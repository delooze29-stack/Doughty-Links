# Doughty's Links (Beta)

A 3D golf game in your browser: Kingfisher Links, The Master Course, Heather Ridge, Little Wren pitch and putt, Downtown, the Train Course, Brick Park and Saltwind Bay by the sea. Practice holes, a driving range, replays, a golf buggy, weather, a course builder and an online leaderboard.

Play it at https://delooze29-stack.github.io/Doughty-Links/

## Where things are saved

Everything goes to the ScoreKer Firebase project. A copy of its rules is kept in the scoreker repo's `firestore.rules`.

- `kfl_rounds`: leaderboard. Beta rounds use a course code starting `b1`, so the board starts fresh. The older scores are still there, untouched.
- `kfl_feedback`: thoughts sent from inside the game. It needs the block in `feedback-rules.txt` adding to the Firebase rules. Until then the game keeps notes on the player's phone and sends them later.

The version from before the beta is on the `before-beta` branch.
