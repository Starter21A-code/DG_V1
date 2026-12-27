# Firestore rules for Squad

Squads need two new collections. Until these rules are published, the SQUAD tab says
"Squads aren't switched on yet" and nothing else in the game is affected.

## How to publish

1. Open the Firebase console → your project → **Firestore Database** → **Rules**.
2. Paste the block below **inside** `match /databases/{database}/documents { ... }`,
   next to your existing `profiles`, `publicProfiles` and `leaderboards` matches.
   Don't replace those.
3. Click **Publish**.

No new indexes are needed: both queries the app makes (`squadCodes` by `uid`, and
`squadLinks` by `members array-contains`) use Firestore's automatic single-field indexes.

```
    // ── Squad ───────────────────────────────────────────────
    // Signed in with Google or email (not an anonymous guest session)
    function isMember() {
      return request.auth != null
        && request.auth.token.firebase.sign_in_provider != 'anonymous';
    }

    // squadCodes/{code}: { uid, createdAt }. One share code per player.
    // Any signed-in player can look a code up; only its owner can create it;
    // codes never change hands.
    match /squadCodes/{code} {
      allow get: if isMember();
      allow list: if isMember() && resource.data.uid == request.auth.uid;
      allow create: if isMember()
        && code.matches('^[A-Z0-9]{6}$')
        && request.resource.data.keys().hasOnly(['uid', 'createdAt'])
        && request.resource.data.uid == request.auth.uid;
      allow update: if false;
      allow delete: if isMember() && resource.data.uid == request.auth.uid;
    }

    // squadLinks/{a_b}: one doc per pair of players, the two uids sorted and
    // joined by "_". Only the two members can read it. The sender creates it
    // as pending, only the recipient can accept it, and either can delete it
    // (decline, cancel or remove from squad).
    match /squadLinks/{linkId} {
      allow read: if isMember() && request.auth.uid in resource.data.members;

      allow create: if isMember()
        && request.resource.data.keys().hasOnly(['members', 'from', 'to', 'status', 'names', 'createdAt'])
        && request.resource.data.from == request.auth.uid
        && request.resource.data.to is string
        && request.resource.data.to != request.auth.uid
        && request.resource.data.status == 'pending'
        && request.resource.data.members is list
        && request.resource.data.members.size() == 2
        && request.resource.data.members[0] < request.resource.data.members[1]
        && request.resource.data.members.hasAll([request.auth.uid, request.resource.data.to])
        && linkId == request.resource.data.members[0] + '_' + request.resource.data.members[1]
        && request.resource.data.names is map
        && request.resource.data.names.size() <= 2;

      allow update: if isMember()
        && resource.data.status == 'pending'
        && resource.data.to == request.auth.uid
        && request.resource.data.status == 'accepted'
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status', 'names', 'acceptedAt'])
        && request.resource.data.names is map
        && request.resource.data.names.size() <= 2;

      allow delete: if isMember() && request.auth.uid in resource.data.members;
    }
```

## What the rules guarantee

- **No guests:** anonymous sessions can't read or write squads.
- **Private pairs:** nobody can read a squad link they aren't part of, so no one can list
  another player's squad.
- **No forced friendships:** a request can only be accepted by the person it was sent to,
  and can't be edited into anything else.
- **One link per pair:** the doc id is the sorted pair, so two players can never have
  duplicate links. If both send a request at once, the second gets "check your requests".
- **Codes can't be stolen:** a code is written once by its owner and never updated.

## Still open (not covered by rules)

- **Squad cap:** the 50-player cap is checked in the app, not in the rules.
- **Spam:** rules can't count requests, so a determined player could send many requests.
  Each one still needs the other person's code or leaderboard card.
- **Exact names:** the rules don't check that the names stored on a link are the players' real
  callsigns. The app shows callsigns from public profiles first, so a stale or odd name only
  shows for players with no public profile.
