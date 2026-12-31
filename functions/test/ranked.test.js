// Needs a local Firestore emulator: set FIRESTORE_EMULATOR_HOST (skipped without it)
const test = require('node:test');
const assert = require('node:assert');
const skip = !process.env.FIRESTORE_EMULATOR_HOST;
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const R = require('../ranked');
const targets = require('../targets.json');

const codes = targets.map(t => t.code);
const MIN = 60000, DAY = 86400000;
let db, n = 0, now = Date.now();
if (!skip) { initializeApp({ projectId: 'demo-dg-fn' }); db = getFirestore(); }

// Fresh players for every test
async function players(count = 2) {
    const ids = Array.from({ length: count }, () => `p${process.pid}x${++n}`);
    await Promise.all(ids.map(id => db.collection('publicProfiles').doc(id).set({ callsign: id.toUpperCase() })));
    return ids;
}
const start = (a, b, mode = 'regular', o = {}) => R.startDuel(db, a, Object.assign({ to: b, mode, codes }, o), now, targets);
const play = (p, duelId, o = {}) => R.playDuel(db, p, Object.assign({ duelId, codes }, o), now, targets);
const save = (p, duelId, round, location, o = {}) => R.saveRound(db, p, Object.assign({ duelId, round, location, done: true }, o), now);
const duel = async id => (await db.collection('rankedDuels').doc(id).get()).data();
const rating = async (p, mode = 'regular') => (await db.collection('ratings').doc(`${mode}_${p}`).get()).data();
async function playAll(p, id, location, from = 1) {
    let last;
    for (let r = from; r <= 5; r++) last = await save(p, id, r, location);
    return last;
}
async function whole(a, b, scoreA, scoreB, mode) {
    const { duelId } = await start(a, b, mode);
    await playAll(a, duelId, scoreA);
    await play(b, duelId);
    return { duelId, end: await playAll(b, duelId, scoreB) };
}
const fails = (promise, match) => assert.rejects(promise, e => {
    assert.ok(e instanceof R.RankedError, e.stack);
    assert.match(e.message + ' ' + e.reason, match);
    return true;
});

test('win, loss and ratings', { skip }, async () => {
    const [a, b] = await players();
    const { duelId, end } = await whole(a, b, 1000, 3000);
    assert.equal(end.status, 'complete');
    assert.deepEqual([end.fromScore, end.toScore], [5000, 15000]);
    assert.equal(Math.round((await rating(b)).rating), 1162);
    assert.equal(Math.round((await rating(a)).rating), 838);
    assert.deepEqual([(await rating(b)).won, (await rating(a)).lost, (await rating(a)).games], [1, 1, 1]);
    const d = await duel(duelId);
    assert.equal(d.closeAt, undefined);
    assert.equal(d.names[a], a.toUpperCase());
    assert.equal(await rating(a, 'hard'), undefined);
});

test('a draw', { skip }, async () => {
    const [a, b] = await players();
    await whole(a, b, 5000, 5000, 'hard');
    assert.equal(Math.round((await rating(a, 'hard')).rating), 1000);
    assert.equal((await rating(b, 'hard')).drawn, 1);
});

test('no scores or targets in the shared duel until it is settled', { skip }, async () => {
    const [a, b] = await players();
    const run = await start(a, b);
    assert.match(run.targets, /^([0-9a-z]{6}\d){5}$/);
    const check = async () => {
        const text = JSON.stringify(await duel(run.duelId));
        assert.ok(!text.includes(run.targets) && !/score|rounds/i.test(text), text);
    };
    await check();
    await save(a, run.duelId, 1, 1234);
    await check();
    await playAll(a, run.duelId, 1234, 2);
    await check();
    assert.equal((await play(b, run.duelId)).targets, run.targets);
    await check();
});

test('saved rounds cannot be changed, skipped or invented', { skip }, async () => {
    const [a, b] = await players();
    const { duelId } = await start(a, b);
    await fails(save(a, duelId, 2, 100), /couldn't be saved/);
    await save(a, duelId, 1, 100, { done: false });
    await save(a, duelId, 1, 5000, { name: 5000 });
    await save(a, duelId, 1, 5000, { name: 0 });
    for (const bad of [5001, -1, 1.5, '5', null]) await fails(save(a, duelId, 2, bad), /couldn't be saved/);
    await fails(save(a, duelId, 2, 100, { name: 2500 }), /couldn't be saved/);
    await fails(save(a, duelId, 2, 100, { trivia: 2500 }), /couldn't be saved/);
    await fails(save(b, duelId, 1, 100), /isn't being played/);
    const run = await play(a, duelId);
    assert.deepEqual(run.rounds, [{ location: 100, name: 5000, trivia: 0 }]);
});

test('hard mode points', { skip }, async () => {
    const [a, b] = await players();
    const { duelId } = await start(a, b, 'hard');
    await fails(save(a, duelId, 1, 100, { name: 5000 }), /couldn't be saved/);
    await save(a, duelId, 1, 4000, { done: false });
    await save(a, duelId, 1, 4000, { name: 2500, done: false });
    await save(a, duelId, 1, 4000, { name: 2500, trivia: 2500 });
    assert.deepEqual((await play(a, duelId)).rounds, [{ location: 4000, name: 2500, trivia: 2500 }]);
});

test('coming back: a round whose answer has shown is not replayed', { skip }, async () => {
    const [a, b] = await players();
    const { duelId } = await start(a, b);
    await save(a, duelId, 1, 200, { done: false });
    assert.equal((await play(a, duelId)).rounds.length, 1);
    await save(a, duelId, 1, 200, { name: 5000 });
    assert.equal((await play(a, duelId)).rounds[0].name, 0);
    for (let r = 2; r < 5; r++) await save(a, duelId, r, 200);
    await save(a, duelId, 5, 200, { done: false });
    assert.deepEqual((await play(a, duelId)).over, { status: 'waiting', score: 1000 });
    await fails(play(a, duelId), /already finished/);
});

test('quitting: unplayed rounds score 0 and the duel goes on', { skip }, async () => {
    const [a, b] = await players();
    const { duelId } = await start(a, b);
    await save(a, duelId, 1, 300);
    now += 10 * MIN;
    await R.closeOverdue(db, now);
    assert.equal((await duel(duelId)).status, 'first_playing');
    now += 6 * MIN;
    await R.closeOverdue(db, now);
    assert.equal((await duel(duelId)).status, 'waiting');
    await play(b, duelId);
    now += 16 * MIN;
    await R.closeOverdue(db, now);
    const d = await duel(duelId);
    assert.deepEqual([d.status, d.fromRounds, d.toRounds], ['complete', [300, 0, 0, 0, 0], [0, 0, 0, 0, 0]]);
    assert.equal((await rating(a)).won, 1);
    await R.closeOverdue(db, now + DAY);
    assert.equal((await rating(a)).games, 1);
});

test('a save after the deadline ends the game', { skip }, async () => {
    const [a, b] = await players();
    const { duelId } = await start(a, b);
    await save(a, duelId, 1, 300);
    now += 16 * MIN;
    const r = await save(a, duelId, 2, 5000);
    assert.deepEqual([r.late, r.status, r.score], [true, 'waiting', 300]);
});

test('repeated and simultaneous saves settle a duel once', { skip }, async () => {
    const [a, b] = await players();
    const { duelId } = await start(a, b);
    await playAll(a, duelId, 100);
    await play(b, duelId);
    for (let r = 1; r < 5; r++) await save(b, duelId, r, 200);
    const all = await Promise.all([1, 2, 3, 4].map(() => save(b, duelId, 5, 200)));
    assert.ok(all.every(r => r.status === 'complete'));
    assert.equal((await rating(b)).games, 1);
    assert.equal((await rating(a)).games, 1);
});

test('declining and expiring change no ratings', { skip }, async () => {
    const [a, b] = await players();
    const one = await start(a, b);
    await fails(R.declineDuel(db, b, { duelId: one.duelId }, now), /can't be declined/);
    await playAll(a, one.duelId, 100);
    await fails(R.declineDuel(db, a, { duelId: one.duelId }, now), /can't be declined/);
    await R.declineDuel(db, b, { duelId: one.duelId }, now);
    await fails(play(b, one.duelId), /already finished/);
    const two = await start(a, b);
    await playAll(a, two.duelId, 100);
    now += 3 * DAY + MIN;
    await fails(play(b, two.duelId), /expired/);
    await R.closeOverdue(db, now);
    assert.equal((await duel(two.duelId)).status, 'expired');
    assert.equal(await rating(a), undefined);
});

test('one open duel per pair, then three a week', { skip }, async () => {
    const [a, b] = await players();
    await start(a, b);
    await fails(start(b, a, 'hard'), /open/);
    now += 16 * MIN;
    await R.closeOverdue(db, now);
    await R.declineDuel(db, b, { duelId: (await db.collection('rankedDuels').where('from', '==', a).get()).docs[0].id }, now);
    await whole(a, b, 1, 2);
    await whole(b, a, 1, 2, 'hard');
    await whole(a, b, 1, 2);
    await fails(start(b, a), /repeat/);
    now += 7 * DAY + MIN;
    await start(b, a);
});

test('two starts at once make one duel', { skip }, async () => {
    const [a, b] = await players();
    const r = await Promise.allSettled([start(a, b), start(b, a), start(a, b)]);
    assert.equal(r.filter(x => x.status === 'fulfilled').length, 1);
});

test('five open duels at most', { skip }, async () => {
    const [a, ...others] = await players(7);
    for (const p of others.slice(0, 5)) await start(a, p);
    await fails(start(a, others[5]), /5 ranked duels waiting/);
});

test('who can be challenged', { skip }, async () => {
    const [a, b, c] = await players(3);
    await fails(start(a, a), /went wrong/);
    await fails(start(a, 'guest1'), /sign in first/);
    await fails(start(a, 'x/y'), /went wrong/);
    await fails(start(a, b, 'daily'), /went wrong/);
    await db.collection('duelSettings').doc(b).set({ accept: 'squad' });
    await fails(start(a, b), /outside their squad/);
    const pair = a < b ? `${a}_${b}` : `${b}_${a}`;
    await db.collection('squadLinks').doc(pair).set({ status: 'accepted', names: {} });
    await start(a, b);
    await db.collection('duelBlocks').doc(`${c}_${a}`).set({ by: c, who: a });
    await fails(start(a, c), /outside their squad/);
    await fails(start(c, a), /blocked/);
});

test('an out-of-date or trimmed equipment list is refused before the clock starts', { skip }, async () => {
    const [a, b] = await players();
    await fails(start(a, b, 'regular', { codes: codes.slice(0, 5) }), /outdated/);
    await fails(start(a, b, 'regular', { codes: undefined }), /outdated/);
    const { duelId, targets: t } = await start(a, b);
    await playAll(a, duelId, 1);
    await fails(play(b, duelId, { codes: codes.filter(c => c !== t.slice(0, 6)) }), /outdated/);
    assert.equal((await duel(duelId)).status, 'waiting');
});

test('outsiders', { skip }, async () => {
    const [a, b, c] = await players(3);
    const { duelId } = await start(a, b);
    await fails(play(c, duelId), /no longer there/);
    await fails(save(c, duelId, 1, 1), /no longer there/);
    await fails(play(b, duelId), /already finished/);
});
