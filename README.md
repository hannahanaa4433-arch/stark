# PROJECT: STRIKE — Mobile FPS starter

## What is included
- Three.js first-person 3D arena prototype with mobile touch controls and desktop keyboard/mouse controls.
- Modes: 1v1, 1v1v1, 2v2, 1v1v1v1 and Aim Training (local prototype).
- Basic multiplayer relay using WebSocket for sharing player positions.
- Capacitor + GitHub Actions workflow to build a debug APK.
- Your uploaded Soldier.glb and selected asset-pack preview/texture references in `www/assets`.

## Build the APK with GitHub
1. Create a new GitHub repository.
2. Upload **all contents** of this ZIP to the repository root (including `.github`).
3. Open the repository's **Actions** tab.
4. Select **Build PROJECT STRIKE APK** and press **Run workflow** (or push to main).
5. Wait for the workflow to finish, open its run, and download the artifact named `PROJECT-STRIKE-debug-apk`.
6. Extract the artifact ZIP; it contains `app-debug.apk`.

## Multiplayer relay
The WebSocket relay is in `server/server.js`. Deploy it on a Node.js host that permits WebSockets, then enter its `wss://...` address in the game. For a local Wi-Fi session, run `npm install` then `npm run server` on a computer on the same network and enter `ws://COMPUTER-LAN-IP:8080` on each device.

Important: GitHub Pages hosts the static game but does **not** run the multiplayer relay. Online multiplayer requires deploying `server/` separately to a Node host and using its secure `wss://` address. Local Wi-Fi requires the relay host to be reachable on the LAN.

## Current prototype limits
This is a playable starter, not a finished commercial 4K shooter. Current multiplayer synchronizes remote player positions only; it does not yet implement authoritative hit detection, matchmaking, team rules, accounts, voice chat, anti-cheat, or production game servers. The selectable match modes currently start local target practice scenarios until a complete match backend is added. The 3D character and FBX/OBJ gun/building packs are included as source assets/references; they are not yet rigged and integrated as animated in-game characters or fully rendered weapon/building models.
