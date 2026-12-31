// Ranked Duel: the referee. Only this code writes ranked data; the security rules
// keep players' devices out. Every function takes the database, the caller and the
// time, so the tests can run it without deploying.
//   rankedDuels/{id}             read by its two players; no scores until it is settled
//   rankedDuels/{id}/runs/{uid}  that player's targets and saved rounds; server only
//   rankedPairs/{a_b}            the pair's recent duels, for the repeat limit; server only
//   ratings/{mode}_{uid}         public
const { randomInt } = require('crypto');
const { FieldValue, Timestamp } = require('firebase-admin/firestore');
const glicko = require('./glicko');

const MODES = ['regular', 'hard'];
const ROUNDS = 5;
const PLAY_MS = 15 * 60000;      // to finish a game once started
const GRACE_MS = 30000;          // for a slow last save
const ANSWER_MS = 3 * glicko.DAY;
const REPEAT_MS = 7 * glicko.DAY;
const REPEAT_MAX = 3;            // ranked duels per pair in that time
const OPEN_MAX = 5;              // unfinished ranked duels sent by one player
const OPEN = ['first_playing', 'waiting', 'second_playing'];

// `message` is shown to the player; `reason` lets the game react
class RankedError extends Error {
    constructor(code, message, reason = null) {
        super(message);
        this.code = code;
        this.reason = reason;
    }
}

const pairId = (a, b) => a < b ? `${a}_${b}` : `${b}_${a}`;
const validId = v => typeof v === 'string' && /^[A-Za-z0-9:-]{1,128}$/.test(v);
const millis = t => t ? t.toMillis() : 0;

function requireId(v) {
    if (!validId(v)) throw new RankedError('invalid-argument', 'Something went wrong. Refresh and try again.');
    return v;
}

// The equipment this player's copy of the game knows. It has to cover nearly all of
// ours, so the list can't be used to choose the targets.
function knownCodes(codes, targets) {
    const known = new Set(Array.isArray(codes) ? codes.filter(c => typeof c === 'string').slice(0, 5000) : []);
    const pool = targets.filter(t => known.has(t.code));
    if (pool.length < targets.length * 0.9) throw new RankedError('failed-precondition', 'Your game is out of date. Refresh it and try again.', 'outdated');
    return { known, pool };
}

function pickTargets(pool) {
    const left = pool.slice();
    return Array.from({ length: ROUNDS }, () => {
        const [t] = left.splice(randomInt(left.length), 1);
        return t.code + randomInt(t.photos);
    }).join('');
}

const roundPoints = r => (r.location || 0) + (r.name || 0) + (r.trivia || 0);
const runRounds = run => Array.from({ length: ROUNDS }, (_, i) => run.rounds[i] ? roundPoints(run.rounds[i]) : 0);
const sum = list => list.reduce((a, b) => a + b, 0);

function readRating(snap, uid, mode) {
    const d = snap.exists ? snap.data() : {};
    return Object.assign({ uid, mode, games: 0, won: 0, lost: 0, drawn: 0 }, glicko.newRating(), d, { lastAt: d.lastAt ? millis(d.lastAt) : null });
}

const shownRating = (r, now) => ({ rating: Math.round(r.rating), provisional: glicko.isProvisional(glicko.currentRd(r, now), r.games) });

// Everything a play, save or close needs. Firestore wants all reads before any write.
async function loadDuel(db, tx, duelId, now) {
    const ref = db.collection('rankedDuels').doc(requireId(duelId));
    const snap = await tx.get(ref);
    if (!snap.exists) throw new RankedError('not-found', 'That duel is no longer there.');
    const duel = snap.data();
    const runRef = uid => ref.collection('runs').doc(uid);
    const ratingRef = uid => db.collection('ratings').doc(`${duel.mode}_${uid}`);
    const [fromRun, toRun, fromRating, toRating] = await tx.getAll(
        runRef(duel.from), runRef(duel.to), ratingRef(duel.from), ratingRef(duel.to));
    return {
        ref, duel, now, runRef, ratingRef,
        runs: { [duel.from]: fromRun.data() || null, [duel.to]: toRun.data() || null },
        ratings: { [duel.from]: readRating(fromRating, duel.from, duel.mode), [duel.to]: readRating(toRating, duel.to, duel.mode) }
    };
}

const isPlaying = (duel, uid) => duel.status === (uid === duel.from ? 'first_playing' : 'second_playing');

// A player's game is over: pass the duel on, or settle it. Rounds never played score 0.
function finishRun(tx, ctx, uid) {
    const { ref, duel, now } = ctx;
    const run = Object.assign(ctx.runs[uid], { finishedAt: Timestamp.fromMillis(now) });
    tx.set(ctx.runRef(uid), run);
    if (uid === duel.from) {
        const expiresAt = Timestamp.fromMillis(now + ANSWER_MS);
        tx.update(ref, { status: 'waiting', expiresAt, closeAt: expiresAt });
        return { status: 'waiting', score: sum(runRounds(run)) };
    }

    const rounds = { [duel.from]: runRounds(ctx.runs[duel.from]), [duel.to]: runRounds(run) };
    const fromScore = sum(rounds[duel.from]), toScore = sum(rounds[duel.to]);
    const result = fromScore > toScore ? 1 : fromScore < toScore ? 0 : 0.5;
    const before = [ctx.ratings[duel.from], ctx.ratings[duel.to]];
    const after = glicko.rateDuel(before[0], before[1], result, now);
    const changes = {};
    [[duel.from, result], [duel.to, 1 - result]].forEach(([player, r], i) => {
        const old = before[i];
        const games = old.games + 1;
        const saved = {
            uid: player, mode: duel.mode, callsign: duel.names[player],
            rating: after[i].rating, rd: after[i].rd, games,
            won: old.won + (r === 1 ? 1 : 0), lost: old.lost + (r === 0 ? 1 : 0), drawn: old.drawn + (r === 0.5 ? 1 : 0),
            lastAt: Timestamp.fromMillis(now)
        };
        tx.set(ctx.ratingRef(player), saved);
        changes[player] = {
            before: old.rating, after: saved.rating,
            rdBefore: old.rd, rdAfter: saved.rd,
            provisional: glicko.isProvisional(saved.rd, games)
        };
    });
    const settled = {
        status: 'complete', fromScore, toScore, fromRounds: rounds[duel.from], toRounds: rounds[duel.to],
        ratings: changes, completedAt: Timestamp.fromMillis(now)
    };
    tx.update(ref, Object.assign({ closeAt: FieldValue.delete() }, settled));
    return { status: 'complete', score: toScore, fromScore, toScore, fromRounds: settled.fromRounds, toRounds: settled.toRounds, ratings: changes };
}

function runForPlayer(ctx, duelId, uid) {
    const run = ctx.runs[uid];
    return {
        duelId, mode: ctx.duel.mode, targets: run.targets, deadline: millis(run.deadline),
        rounds: run.rounds.map(r => ({ location: r.location, name: r.name || 0, trivia: r.trivia || 0 }))
    };
}

const newRun = (targets, now) => ({ targets, rounds: [], startedAt: Timestamp.fromMillis(now), deadline: Timestamp.fromMillis(now + PLAY_MS) });

// Can `me` duel `to`? The same checks the security rules make for unranked duels.
async function checkOpponent(db, tx, me, to) {
    const doc = (c, id) => db.collection(c).doc(id);
    const [link, theirProfile, myProfile, settings, blockedMe, blockedThem] = await tx.getAll(
        doc('squadLinks', pairId(me, to)), doc('publicProfiles', to), doc('publicProfiles', me),
        doc('duelSettings', to), doc('duelBlocks', `${to}_${me}`), doc('duelBlocks', `${me}_${to}`));
    const squad = link.exists && link.data().status === 'accepted';
    if (!theirProfile.exists && !squad) throw new RankedError('failed-precondition', "That player can't be challenged yet. They need to sign in first.");
    if (blockedThem.exists) throw new RankedError('failed-precondition', "You've blocked that player.");
    if (blockedMe.exists || (!squad && settings.exists && settings.data().accept !== 'anyone')) {
        throw new RankedError('failed-precondition', "That player isn't taking duels from players outside their squad.");
    }
    const callsign = (snap, fallback) => String((snap.exists && snap.data().callsign) || fallback || 'PLAYER').slice(0, 32);
    const linkNames = (link.exists && link.data().names) || {};
    return { [me]: callsign(myProfile, linkNames[me]), [to]: callsign(theirProfile, linkNames[to]) };
}

async function startDuel(db, me, data, now, targets) {
    const to = requireId(data.to);
    const mode = data.mode;
    if (!MODES.includes(mode) || to === me) throw new RankedError('invalid-argument', 'Something went wrong. Refresh and try again.');
    const { pool } = knownCodes(data.codes, targets);
    const duels = db.collection('rankedDuels');
    const pair = pairId(me, to);
    const pairRef = db.collection('rankedPairs').doc(pair);

    return db.runTransaction(async tx => {
        const names = await checkOpponent(db, tx, me, to);
        const pairSnap = await tx.get(pairRef);
        const recent = ((pairSnap.exists && pairSnap.data().recent) || []).filter(r => r.at > now - REPEAT_MS);
        const past = recent.length ? await tx.getAll(...recent.map(r => duels.doc(r.id))) : [];
        const live = past.filter(s => s.exists && !['declined', 'expired'].includes(s.data().status));
        if (live.some(s => OPEN.includes(s.data().status))) throw new RankedError('failed-precondition', `You already have a ranked duel open with ${names[to]}.`, 'open');
        if (live.length >= REPEAT_MAX) throw new RankedError('failed-precondition', `You've played ${names[to]} ranked ${REPEAT_MAX} times in 7 days. You can still play unranked.`, 'repeat');
        const sent = await tx.get(duels.where('from', '==', me).where('status', 'in', OPEN));
        if (sent.size >= OPEN_MAX) throw new RankedError('failed-precondition', `You have ${OPEN_MAX} ranked duels waiting. Try again when one is answered.`, 'open');
        const mine = readRating(await tx.get(db.collection('ratings').doc(`${mode}_${me}`)), me, mode);

        const ref = duels.doc();
        const run = newRun(pickTargets(pool), now);
        tx.set(ref, {
            members: [me, to], pair, from: me, to, names, mode, status: 'first_playing',
            fromRating: shownRating(mine, now),
            createdAt: Timestamp.fromMillis(now), deadline: run.deadline,
            closeAt: Timestamp.fromMillis(now + PLAY_MS + GRACE_MS)
        });
        tx.set(ref.collection('runs').doc(me), run);
        tx.set(pairRef, { recent: live.map(s => ({ id: s.id, at: millis(s.data().createdAt) })).concat({ id: ref.id, at: now }) });
        return { duelId: ref.id, mode, targets: run.targets, deadline: millis(run.deadline), rounds: [] };
    });
}

// Start answering a duel, or pick up a game that was interrupted
async function playDuel(db, me, data, now, targets) {
    return db.runTransaction(async tx => {
        const ctx = await loadDuel(db, tx, data.duelId, now);
        const { duel, ref } = ctx;
        if (!duel.members.includes(me)) throw new RankedError('permission-denied', 'That duel is no longer there.');

        if (me === duel.to && duel.status === 'waiting') {
            if (millis(duel.expiresAt) <= now) throw new RankedError('failed-precondition', 'That duel has expired.');
            const { known } = knownCodes(data.codes, targets);
            const run = newRun(ctx.runs[duel.from].targets, now);
            if (run.targets.match(/.{7}/g).some(t => !known.has(t.slice(0, 6)))) throw new RankedError('failed-precondition', 'Your game is out of date. Refresh it and try again.', 'outdated');
            ctx.runs[me] = run;
            tx.set(ctx.runRef(me), run);
            tx.update(ref, { status: 'second_playing', deadline: run.deadline, closeAt: Timestamp.fromMillis(now + PLAY_MS + GRACE_MS) });
            return runForPlayer(ctx, ref.id, me);
        }

        if (!isPlaying(duel, me)) throw new RankedError('failed-precondition', 'That game is already finished.');
        const run = ctx.runs[me];
        // The answer to a round shows once its location is in, so it can't be replayed
        const last = run.rounds[run.rounds.length - 1];
        if (last) last.done = true;
        if (now > millis(run.deadline) || (last && run.rounds.length === ROUNDS)) {
            return { duelId: ref.id, over: finishRun(tx, ctx, me) };
        }
        if (last) tx.set(ctx.runRef(me), run);
        return runForPlayer(ctx, ref.id, me);
    });
}

const inRange = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;

// Saves part of a round. Sent as each answer is given; nothing already saved can be
// changed, so a repeat of the same save is harmless.
async function saveRound(db, me, data, now) {
    const { round, location, name = null, trivia = null, done = false } = data;
    const bad = () => new RankedError('invalid-argument', "That round couldn't be saved.");
    if (!Number.isInteger(round) || round < 1 || round > ROUNDS || !inRange(location, 5000)) throw bad();

    return db.runTransaction(async tx => {
        const ctx = await loadDuel(db, tx, data.duelId, now);
        const { duel } = ctx;
        if (!duel.members.includes(me)) throw new RankedError('permission-denied', 'That duel is no longer there.');
        const run = ctx.runs[me];
        if (!isPlaying(duel, me)) {
            if (run && run.finishedAt) return { status: duel.status };
            throw new RankedError('failed-precondition', "That duel isn't being played.");
        }
        const hard = duel.mode === 'hard';
        if (name !== null && name !== 0 && name !== (hard ? 2500 : 5000)) throw bad();
        if (trivia !== null && trivia !== 0 && !(hard && trivia === 2500)) throw bad();
        if (now > millis(run.deadline) + GRACE_MS) return Object.assign(finishRun(tx, ctx, me), { late: true });

        const saved = run.rounds.length;
        if (round > saved + 1) throw bad();
        if (round === saved + 1) {
            if (saved) run.rounds[saved - 1].done = true;
            run.rounds.push({ location, name: null, trivia: null, done: false, at: now });
        }
        const r = run.rounds[round - 1];
        if (!r.done) {
            if (r.name === null) r.name = name;
            if (r.trivia === null) r.trivia = trivia;
            if (done === true) { r.done = true; r.ms = now - r.at; }
        }
        if (run.rounds.length === ROUNDS && run.rounds[ROUNDS - 1].done) return finishRun(tx, ctx, me);
        tx.set(ctx.runRef(me), run);
        return { status: duel.status };
    });
}

async function declineDuel(db, me, data, now) {
    const ref = db.collection('rankedDuels').doc(requireId(data.duelId));
    return db.runTransaction(async tx => {
        const snap = await tx.get(ref);
        if (!snap.exists || snap.data().to !== me || snap.data().status !== 'waiting') {
            throw new RankedError('failed-precondition', "That duel can't be declined now.");
        }
        tx.update(ref, { status: 'declined', completedAt: Timestamp.fromMillis(now), closeAt: FieldValue.delete() });
        return { status: 'declined' };
    });
}

// Ends games nobody came back to, and invites nobody answered
async function closeOverdue(db, now) {
    const overdue = await db.collection('rankedDuels').where('closeAt', '<=', Timestamp.fromMillis(now)).limit(200).get();
    let closed = 0;
    for (const doc of overdue.docs) {
        try {
            await db.runTransaction(async tx => {
                const ctx = await loadDuel(db, tx, doc.id, now);
                const { duel, ref } = ctx;
                if (!duel.closeAt || millis(duel.closeAt) > now) return; // moved on since the search
                if (duel.status === 'first_playing') finishRun(tx, ctx, duel.from);
                else if (duel.status === 'second_playing') finishRun(tx, ctx, duel.to);
                else tx.update(ref, { status: 'expired', closeAt: FieldValue.delete() });
                closed++;
            });
        } catch (e) {
            console.error(`Couldn't close ranked duel ${doc.id}:`, e); // the next run tries again
        }
    }
    return closed;
}

module.exports = { RankedError, startDuel, playDuel, saveRound, declineDuel, closeOverdue, PLAY_MS, GRACE_MS, ANSWER_MS, REPEAT_MS };
