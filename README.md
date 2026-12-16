# River Room · Poker Assistant

Static HTML/CSS/ES modules with Firebase Realtime Database and anonymous authentication.

## Local development
Use Node.js 20+ and run `npm test`. Serve the repository with a static HTTP server (not file://). Enable anonymous authentication and configure Firebase Web App settings in firebase-config.json. Never commit service-account credentials.

## Deployment
Back up existing database rules and test the proposed database.rules.json against a separate Firebase project or emulator first. Verify dealer/player permissions, sharing, fold, reconnect, timer and new-hand behavior on two devices. Deploy rules with `firebase deploy --only database --project YOUR_PROJECT_ID` after review. Deploy static files together (including poker.worker.js). Existing rooms without version are treated as version zero. Close old rooms before rollout where practical. Do not assume GitHub Pages deploys Firebase rules.

## Architecture
app.js coordinates UI and room state; poker.js is the pure evaluator; poker.worker.js handles enumeration off the main thread; view.js renders results. Room mutations use optimistic version checks. Hand probability is not opponent win equity.

## Limitations
Room IDs act as invitation links; anonymous accounts are not verified identities. Private cards are stored locally and shared cards are retained until overwritten or room closure; old-round cards cannot be read by dealer under the proposed rules. Test security rules before production. Use only where assistance is permitted.
