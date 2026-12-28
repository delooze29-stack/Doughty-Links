# Doughty's Links (Beta)

A 3D golf game in your browser: Kingfisher Links, The Master Course, Heather Ridge, Little Wren pitch and putt, Downtown, the Train Course, Brick Park and Saltwind Bay by the sea. Practice holes, a driving range, replays, a golf buggy, weather, a course builder and an online leaderboard.

Play it at https://delooze29-stack.github.io/Doughty-Links/

## Where things are saved

Everything goes to the Firebase project `scoreker-5531f`. **Do not delete that Firebase project.** Its rules are in `firestore.rules` here and go live with the **Publish rules** button in the Actions tab.

- `kfl_rounds`: leaderboard. Beta rounds use a course code starting `b1`, so the board starts fresh. The older scores are still there, untouched.
- `kfl_feedback`: thoughts sent from inside the game. Read them in the Firebase console.
- `kfl_keys` and `kfl_players`: player names and scrambled game PINs.

The version from before the beta is on the `before-beta` branch.
