# Ranked Duel plan

31 December 2026. **Stage 1 is live.** Step 4 of section 13, a ranked duel between two real accounts, is still to do. Stage 3 (leaderboards) is built. Stage 2 has not been started.

## 1. What we're building

Duel gets a Glicko-1 rating for Regular and another for Hard. Duels are ranked unless the challenger ticks **Play unranked**. It ships in three stages, each usable on its own:

1. **Ranked duels with a player you choose**, in your squad or not, with your own rating shown.
2. **Any player**: get matched automatically with someone near your rating.
3. **Public leaderboards**, one per mode, once enough people have settled ratings.

Unranked duels work as they do now: any signed-in player who accepts them, any filters. Ranked follows the same "Who can duel me" setting, blocks and limit of one open duel per pair outside your squad.

## 2. How it plays

**Starting a duel**

1. Duel → New Duel → choose a squadmate, a recent opponent or someone on the leaderboard (from stage 2, or **Any player**).
2. Choose Regular or Hard. "Play unranked" is unticked.
3. Ranked uses all equipment and countries, so the filters are hidden. Ticking "Play unranked" shows them.
4. The button reads **BEGIN RANKED DUEL** or **BEGIN DUEL**. The choice can't change after that.

**Answering a duel**

- The invite shows "Ranked · Hard", the opponent's rating and the time left.
- Declining, or never opening it, changes nobody's rating.
- The challenger's score is hidden until you finish.

**Finishing**

- The first player sees "Score sent. Your rating updates when they've played."
- The second player sees the result, the round table and the change, such as "1000 → 1162 (+162)".
- The first player sees the same in Duel → Results next time they open it.
- Only win, loss or draw counts. Equal scores are a draw.

**Quitting or losing connection**

- Each answer is saved as it's given, so a round can't be replayed once its location has been guessed. You have 15 minutes from starting to come back and carry on.
- After that, unplayed rounds score 0 and the duel goes on.
- This replaces the "quitting is an automatic loss" rule I suggested earlier. It has nearly the same effect, but is kinder to someone whose phone dies in round 5.

## 3. Rating rules

| Setting | Value |
|---|---|
| Starting rating | 1000 |
| Starting RD (uncertainty) | 350 |
| Lowest RD | 45 |
| Highest RD | 350 |
| RD growth | From 60 back to 350 after a year away (c² = 325.75 a day) |
| Lowest rating | 100 |
| Update | After every completed ranked duel |
| Shown as "1000?" | Until 10 games are played and RD is 120 or less |

Regular and Hard are fully separate, including RD and games played.

**The calculation, for each player**

```
q  = ln(10) / 400
RD = min(350, sqrt(RD² + 325.75 × days since last ranked game))
g  = 1 / sqrt(1 + 3q² × RDopp² / π²)
E  = 1 / (1 + 10^(−g × (rating − ratingOpp) / 400))
v  = 1 / (1/RD² + q² × g² × E × (1 − E))

new rating = rating + q × v × g × (result − E)      result: 1, 0.5 or 0
new RD     = max(45, sqrt(v))
```

Both players are calculated from their ratings before the duel. Ratings are stored unrounded and shown rounded.

**Values the tests must reproduce**

| Case | Result |
|---|---|
| Glicko paper example: 1500 (RD 200) beats 1400 (30), loses to 1550 (100) and 1700 (300) | 1464, RD 151.4 |
| New player beats new player | 1000 → 1162 |
| New player beats a settled 1000 (RD 60) | 1000 → 1175 |
| Settled 1000 beats a new player | 1000 → 1007 |
| Settled 1000 beats a settled 1000 | 1000 → 1010 |
| Settled 1000 beats a settled 1200 | 1000 → 1015 |

## 4. Fairness rules

- **Repeat opponents:** only 3 ranked duels per pair in any 7 days, both modes combined. After that, the ranked option is switched off for that opponent, with the reason shown, and "Play unranked" is ticked.
- **The server picks the targets**, so nobody can choose or reroll them.
- **Both players get the same questions.** Done: the name choices and Hard mode trivia now come from the duel's targets, for unranked duels and challenge links too.
- **No leaks:** the "Challenge a friend" link on the results screen contains the targets and score. It's hidden for ranked duels until both players have finished.
- **Sign-in required**, as now. Guests can't play Duel.

**What this won't stop:** the answers are in `data.js`, which anyone can open, and players can look things up while playing. The server will reject impossible scores, but it can't prove someone played honestly. It will store how long each round took, so suspicious results can be reviewed. That's reasonable for a free game with no prizes.

## 5. The server part

The game stays on its current hosting. A new `functions/` folder holds a few Firebase Cloud Functions, which become the only thing allowed to write ranked data.

| Function | What it does |
|---|---|
| `startRankedDuel` | Checks who the opponent accepts duels from, blocks and the repeat limit, picks 5 targets, creates the duel, starts the 15-minute clock |
| `playRankedDuel` | Starts the opponent's clock and returns the targets, or resumes an interrupted game |
| `declineRankedDuel` | Closes an unopened invite with no rating change |
| `saveRankedRound` | Saves each answer, once, after checking the points are possible; settles the duel when both have finished |
| `findRankedDuel` | Stage 2: finds a waiting run or starts a new one |
| `closeRankedDuels` | Runs hourly: ends abandoned games and expires old invites |

**Settling a duel** happens in one Firestore transaction: check it isn't already settled, read both ratings, calculate, write both ratings and the result. A duel can't be counted twice, even if a phone retries.

**Possible points per round**

| | Location | Name | Trivia |
|---|---|---|---|
| Regular | 0–5,000 | 0 or 5,000 | none |
| Hard | 0–5,000 | 0 or 2,500 | 0 or 2,500 |

**Target list:** the server needs a small list of equipment codes and photo counts, built from `data.js` by a script before each deploy. The game sends the equipment it knows, and the server only picks from that. Adding equipment breaks nothing, but new items only appear in ranked after a functions deploy. **Renaming or removing equipment, or removing photos, needs a functions deploy with the release.**

## 6. Data

**`rankedDuels/{id}`**: readable by its two players, written only by the server.

- Players, callsigns, mode, targets, status, created and expiry times
- Who has finished, without the scores
- After settling: both scores and rounds, the result, and each player's rating and RD before and after

**`rankedDuels/{id}/runs/{uid}`**: that player's saved rounds, timings and deadline. Readable only by the server, so neither score can be seen early.

**`ratings/{mode}_{uid}`**: publicly readable, written only by the server.

- Mode, uid, callsign, rating, RD, games, wins, losses, draws, last game time

Duel statuses: `first_playing` → `waiting` → `second_playing` → `complete`, or `declined` / `expired`.

Every settled duel keeps its before and after values, so all ratings can be recalculated if the settings change.

The existing `duels` collection and its rules stay as they are for unranked duels. I'll supply a complete `FIRESTORE_RULES.txt` to paste, as usual.

## 7. Any player (stage 2)

1. Choosing **Any player** looks for a finished run in the same mode that's waiting for an opponent.
2. It picks the closest rating, within 200 points at first. If there isn't one, it tries 400, then anyone.
3. It skips your own runs, people you've hit the repeat limit with, and targets you've already had in a recent ranked duel.
4. If nothing fits, you play a new run and it waits up to 7 days. If nobody takes it, it closes with no rating change.

You're told "Matched with a player" before you begin, but the name, rating and score appear only afterwards. Otherwise people could back out of difficult matches. Each player can have up to 3 runs waiting per mode.

## 8. Leaderboards (stage 3)

**Built 31 December 2026.**

- A 🏆 button to the right of each Special Ops game opens that game's leaderboard. Duel's has Standard and Hard Mode tabs, and also opens from the ratings in the Duel menu.
- Top 100: position, callsign, rating, and wins–losses–draws. Your own row is always shown.
- To have a position you need 10 games and an RD of 120 or less. A settled player drops off after roughly 25–33 days away, and returns once they've played enough.
- Everyone else who has played is listed underneath as "Not placed yet", with their provisional rating and progress such as "3/10 duels". This replaced the 20-player opening rule, which could have kept the boards empty for months.
- Player cards also show both ratings.

## 9. Changes to the game

| File | Change |
|---|---|
| `index.html` | Add the Firebase Functions script, the "Play unranked" tick box and the Rankings screen |
| `app.js` | Ranked flow, resume, matching questions, rating display, ranked wins added to the squad head-to-head record |
| `style.css` | Tick box, rating and Rankings styles |
| `sw.js` | New cache version |
| `FIRESTORE_RULES.txt` | Rules for the new collections |
| `privacy-policy.html` | Say that ratings and callsigns are public and that opponents see your results; add ratings to the deletion section |
| `functions/` (new) | The server code and its tests |

If the server can't be reached, ranked shows "Ranked isn't available right now" and unranked still works.

When someone asks for their account to be deleted, their `ratings` entries need deleting and their name needs removing from `rankedDuels`. There is no script yet: delete `ratings/regular_{uid}` and `ratings/hard_{uid}` by hand in the Firebase console, and edit the name in their `rankedDuels`.

## 10. Cost

- Cloud Functions need Firebase's pay-as-you-go **Blaze** plan, with a card on file.
- [Free each month](https://firebase.google.com/pricing): 2 million function calls. I estimate about 15 calls per duel, so that's roughly 130,000 duels.
- Free each day: 20,000 Firestore writes and 50,000 reads, shared with the rest of the game. At about 25 writes per duel, writes would run out first, at around 800 duels a day.
- The hourly job fits in the [three free scheduled jobs](https://firebase.google.com/docs/functions/schedule-functions) per Google account.
- So I'd expect it to cost nothing, or close to it, at first.
- **An ordinary budget alert only emails you; it doesn't stop spending.** Firebase does offer [spend caps](https://firebase.google.com/docs/projects/billing/avoid-surprise-bills) for Cloud Functions, but not for Firestore. I'd set both a cap and an alert.

## 11. Build order

**Before anything:** test the current Duel with two real accounts. Ranked shares its screens and game flow.

**Stage 1: ranked duels with a chosen player**

1. Make both players' questions match, for unranked duels too. **Done.**
2. Write the rating calculation and its tests.
3. Write the functions and rules.
4. Test everything on this computer with Firebase's emulator and made-up accounts: win, loss, draw, decline, expiry, quitting, resuming, double submission, the repeat limit, and attempts to read the opponent's score early.
5. Build the screens.
6. You upgrade to Blaze, set the cap and alert, sign in to the Firebase tool, deploy the functions and publish the rules.
7. Play one real ranked duel in each mode with two accounts, then release the game update.

**Stage 2: any player.** Matching, waiting runs and the queue tests.

**Stage 3: leaderboards.** Rankings screens, the 20-player gate and player card ratings.

**Undoing it:** a single switch in the game hides ranked and leaves unranked working. Ratings are kept.

## 12. Decisions for you

| Question | My recommendation |
|---|---|
| Are you happy to move Firebase to Blaze? | Yes. Without it, players' own devices would set the ratings. |
| Does an unfinished game score 0 for unplayed rounds, or lose outright? | Score 0 for unplayed rounds |
| Should ranked have a visible timer per round? | Not at launch. Review the stored timings first. |
| Is 3 ranked duels per pair per week right? | Yes; easy to change later |
| Should ranked wins count towards the planned Duellist medal? | Yes, ranked and unranked both |

Only the Blaze decision blocks the server going live. Steps 1–5 of stage 1 can be built and tested without it.

## 13. Going live with stage 1

In this order, because the game update relies on the first two:

1. Paste the whole of `FIRESTORE_RULES.txt` into Firebase → Firestore → Rules and publish.
2. Install the Firebase tool, sign in, then deploy from the project folder:
   - `npm install -g firebase-tools`
   - `firebase login`
   - `npm install --prefix functions`
   - `firebase deploy --only functions`
3. Set a Cloud Functions spend cap (Firebase → Usage and billing → Details & settings).
4. Play one ranked duel in each mode with two real accounts, using a local copy of the game.
5. Commit and push the game update.

To switch ranked off, set `RANKED_ENABLED` to `false` in `app.js`, raise the cache version in `sw.js` and push.
