// Glicko-1 (Mark Glickman, public domain: https://www.glicko.net/glicko.html),
// updated after every game. A rating is { rating, rd, lastAt } with lastAt in ms.
const START_RATING = 1000;
const MIN_RATING = 100;
const MAX_RD = 350;
const MIN_RD = 45;      // keeps regular players' ratings moving
const SETTLED_RD = 120; // with SETTLED_GAMES, when a rating stops being provisional
const SETTLED_GAMES = 10;
const DAY = 86400000;
const RD_GROWTH = (MAX_RD ** 2 - 60 ** 2) / 365; // a settled player is back to MAX_RD after a year away
const Q = Math.log(10) / 400;

const weight = rd => 1 / Math.sqrt(1 + 3 * Q * Q * rd * rd / Math.PI ** 2);

function newRating() {
    return { rating: START_RATING, rd: MAX_RD, lastAt: null };
}

// Uncertainty grows while a player is away
function currentRd({ rd, lastAt }, now) {
    const days = lastAt ? Math.max(0, now - lastAt) / DAY : 0;
    return Math.min(MAX_RD, Math.sqrt(rd * rd + RD_GROWTH * days));
}

// games: [{ rating, rd, result }] against each opponent; result is 1, 0.5 or 0
function update(rating, rd, games) {
    let information = 0, surprise = 0;
    for (const g of games) {
        const w = weight(g.rd);
        const expected = 1 / (1 + 10 ** (-w * (rating - g.rating) / 400));
        information += Q * Q * w * w * expected * (1 - expected);
        surprise += w * (g.result - expected);
    }
    const variance = 1 / (1 / (rd * rd) + information);
    return { rating: rating + Q * variance * surprise, rd: Math.sqrt(variance) };
}

// Both players after one duel, each worked out from the ratings before it.
// result is a's: 1 win, 0.5 draw, 0 loss
function rateDuel(a, b, result, now) {
    const rdA = currentRd(a, now), rdB = currentRd(b, now);
    const finish = r => ({ rating: Math.max(MIN_RATING, r.rating), rd: Math.max(MIN_RD, r.rd), lastAt: now });
    return [
        finish(update(a.rating, rdA, [{ rating: b.rating, rd: rdB, result }])),
        finish(update(b.rating, rdB, [{ rating: a.rating, rd: rdA, result: 1 - result }]))
    ];
}

function isProvisional(rd, games) {
    return games < SETTLED_GAMES || rd > SETTLED_RD;
}

module.exports = { newRating, currentRd, update, rateDuel, isProvisional, START_RATING, MIN_RATING, MAX_RD, MIN_RD, DAY };
