const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { setGlobalOptions } = require('firebase-functions/v2');
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const ranked = require('./ranked');
const targets = require('./targets.json');

initializeApp();
// maxInstances also limits what a flood of calls could cost
setGlobalOptions({ region: 'europe-west1', maxInstances: 5, memory: '256MiB' });

// Signed-in players only; guests have anonymous sessions
const forPlayers = action => onCall(async request => {
    const { auth, data } = request;
    if (!auth || auth.token.firebase?.sign_in_provider === 'anonymous') {
        throw new HttpsError('unauthenticated', 'Sign in to play ranked duels.');
    }
    try {
        return await action(getFirestore(), auth.uid, data || {}, Date.now(), targets);
    } catch (e) {
        if (e instanceof ranked.RankedError) throw new HttpsError(e.code, e.message, { reason: e.reason });
        console.error(e);
        throw new HttpsError('internal', "Ranked isn't available right now.");
    }
});

exports.startRankedDuel = forPlayers(ranked.startDuel);
exports.playRankedDuel = forPlayers(ranked.playDuel);
exports.saveRankedRound = forPlayers(ranked.saveRound);
exports.declineRankedDuel = forPlayers(ranked.declineDuel);
exports.closeRankedDuels = onSchedule('every 60 minutes', async () => {
    const closed = await ranked.closeOverdue(getFirestore(), Date.now());
    if (closed) console.log(`Closed ${closed} overdue ranked duels`);
});
