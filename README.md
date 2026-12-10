# Limber desk breaks

Little breaks, big difference. Limber nudges you away from your screen through the working day and walks you through a quick routine of stretches and light exercise, acted out by Limber himself.

![Limber counting down to the next break](store/screenshots/1-countdown.png)

## Download

| Computer | Download |
|---|---|
| Windows 10 or 11 | [Limber-Windows-Setup.exe](../../releases/latest/download/Limber-Windows-Setup.exe) |
| Mac with Apple silicon (M1 or later) | [Limber-Mac-AppleSilicon.zip](../../releases/latest/download/Limber-Mac-AppleSilicon.zip) |
| Mac with an Intel chip | [Limber-Mac-Intel.zip](../../releases/latest/download/Limber-Mac-Intel.zip) |

Not sure which Mac you have? Apple menu > About This Mac: "Chip" means Apple silicon, "Processor" means Intel.

### Installing on Windows
1. Run `Limber-Windows-Setup.exe`.
2. If Windows says "Windows protected your PC", click **More info**, then **Run anyway**. (Limber isn't code-signed yet, so Windows doesn't recognise it.)
3. Limber lives in the system tray, next to the clock, and starts with Windows. Right-click the tray icon to quit.

### Installing on a Mac
1. Double-click the zip, then drag **Limber** into your Applications folder.
2. Open it. macOS will say it can't check Limber for malicious software. Click **Done**.
3. Go to **System Settings > Privacy & Security**, scroll down and click **Open Anyway** next to Limber. You only do this once.
4. Allow notifications when asked. Limber shows a countdown in the menu bar and opens at login.

## What it does
- A nudge every 30 to 90 minutes during your working hours, with a heads-up a minute before.
- A 2 to 5 minute guided routine from 48 desk-friendly moves, with a timer and side switches.
- Goals to tailor the moves: posture, running, skiing, swimming, back care and flexibility.
- Gentle, standard or deeper intensity.
- Mini mode to tuck Limber into a corner of your screen.
- Streaks and minutes moved this week.

## Privacy
Limber has no account and makes no internet connections. Your settings and stats stay on your own computer. See [PRIVACY.md](PRIVACY.md).

## A note on safety
Limber offers general wellbeing movements, not medical advice. Stretch to a comfortable tension, never to pain. Stop any move that hurts, and skip anything your doctor or physiotherapist has told you to avoid.

## Say thanks
Limber is free. If it helps you, you can [buy me a coffee on Ko-fi](https://ko-fi.com/jthenerd).

## Building it yourself
You need Node.js 22.
```
npm ci
npm start            # run Limber
npm run build:win    # Windows app in dist/win-unpacked
npm run build:mac    # Mac apps in dist/mac-arm64 and dist/mac
```
The page itself is `src/index.html`. `scripts/prepare.js` copies it into `app/` with the fonts bundled. Releases are built by GitHub Actions: see [docs/RELEASING.md](docs/RELEASING.md).

## Licence
Limber is released under the MIT licence (see [LICENSE](LICENSE)). The Rubik and Inter fonts are under the SIL Open Font License (see `app/fonts`).
