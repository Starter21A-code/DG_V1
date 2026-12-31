const test = require('node:test');
const assert = require('node:assert');
const g = require('../glicko');
const near = (got, want, by = 0.5) => assert.ok(Math.abs(got - want) <= by, `${got} is not ${want}`);
const now = 1e12;
const player = (rating, rd) => ({ rating, rd, lastAt: now });

test("the Glicko paper's worked example", () => {
    const r = g.update(1500, 200, [
        { rating: 1400, rd: 30, result: 1 }, { rating: 1550, rd: 100, result: 0 }, { rating: 1700, rd: 300, result: 0 }]);
    near(r.rating, 1464.1, 0.1);
    near(r.rd, 151.4, 0.1);
});

test('typical duels', () => {
    const win = (a, b) => g.rateDuel(a, b, 1, now)[0].rating;
    near(win(player(1000, 350), player(1000, 350)), 1162);
    near(win(player(1000, 350), player(1000, 60)), 1175);
    near(win(player(1000, 60), player(1000, 350)), 1007);
    near(win(player(1000, 60), player(1000, 60)), 1010);
    near(win(player(1000, 60), player(1200, 60)), 1015);
});

test('a draw between equals changes nothing, and results mirror', () => {
    const [a, b] = g.rateDuel(player(1000, 80), player(1000, 80), 0.5, now);
    near(a.rating, 1000, 1e-9);
    const [w, l] = g.rateDuel(player(1000, 80), player(1000, 80), 1, now);
    near(w.rating - 1000, 1000 - l.rating, 1e-9);
    near(a.rd, b.rd, 1e-9);
});

test('limits: rating floor, RD floor and RD growth', () => {
    assert.equal(g.rateDuel(player(101, 350), player(100, 350), 0, now)[0].rating, g.MIN_RATING);
    assert.equal(g.rateDuel(player(1000, 45), player(1000, 45), 1, now)[0].rd, g.MIN_RD);
    near(g.currentRd({ rd: 60, lastAt: now - 365 * g.DAY }, now), 350, 0.01);
    near(g.currentRd({ rd: 60, lastAt: now - 30 * g.DAY }, now), 115.6, 0.1);
    assert.equal(g.currentRd({ rd: 350, lastAt: null }, now), 350);
});

test('provisional until 10 games and an RD of 120', () => {
    assert.equal(g.isProvisional(100, 9), true);
    assert.equal(g.isProvisional(121, 10), true);
    assert.equal(g.isProvisional(120, 10), false);
});
