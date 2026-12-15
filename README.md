# Limber desk breaks

Little breaks, big difference. Limber nudges you away from your screen through the working day and walks you through a quick routine of stretches and light exercise, acted out by Limber himself.

![Limber counting down to the next break](store/screenshots/1-countdown.png)

## Download

**On Windows?** Get [Limber from the Microsoft Store](https://apps.microsoft.com/detail/9PNVWZVHHCB6). It's signed by Microsoft and updates itself.

| Computer | Download |
|---|---|
| Windows 10 or 11 | [Microsoft Store](https://apps.microsoft.com/detail/9PNVWZVHHCB6) (recommended), or the installer: [Limber-Windows-Setup.exe](../../releases/latest/download/Limber-Windows-Setup.exe) |
| Mac with Apple silicon (M1 or later) | [Limber-Mac-AppleSilicon.zip](../../releases/latest/download/Limber-Mac-AppleSilicon.zip) |
| Mac with an Intel chip | [Limber-Mac-Intel.zip](../../releases/latest/download/Limber-Mac-Intel.zip) |

Not sure which Mac you have? Apple menu > About This Mac: "Chip" means Apple silicon, "Processor" means Intel.

### Installing on Windows
**From the Microsoft Store (recommended)**
1. Open [Limber on the Microsoft Store](https://apps.microsoft.com/detail/9PNVWZVHHCB6) and click **Get** or **Install**.
2. Open Limber from the Start menu. It lives in the system tray, next to the clock. Right-click the tray icon to quit.
3. To have it start with Windows, check it's switched on in **Settings > Apps > Startup**.
4. The Store keeps Limber up to date for you, and there's no security warning to click through.

The Store listing is unlisted, so Limber won't appear if you search the Store. Use the link above.

**Or with the installer**
1. Run `Limber-Windows-Setup.exe`.
2. If Windows says "Windows protected your PC", click **More info**, then **Run anyway**. (The installer isn't code-signed, so Windows doesn't recognise it. The Store version is signed by Microsoft.)
3. Limber lives in the system tray, next to the clock, and starts with Windows. Right-click the tray icon to quit.

**Switching from the installer to the Store version?** Uninstall the old one first in **Settings > Apps**, so you don't get two Limbers in the tray. Your settings and streaks may not carry over.

### Installing on a Mac
1. Double-click the zip, then drag **Limber** into your Applications folder.
2. Open it. macOS will say it can't check Limber for malicious software. Click **Done**.
3. Go to **System Settings > Privacy & Security**, scroll down and click **Open Anyway** next to Limber. You only do this once.
4. Allow notifications when asked. Limber shows a countdown in the menu bar and opens at login.

## What it does
- A nudge every 30 to 90 minutes during your working hours, with a heads-up a minute before.
- A 2 to 5 minute guided routine from 63 desk-friendly moves, with a timer and side switches.
- An optional 5-second pause between moves, showing what's next so you can get ready.
- Goals to tailor the moves: posture, running, skiing, swimming, back care and flexibility.
- Gentle, standard or deeper intensity.
- Mini mode to tuck Limber into a corner of your screen.
- Streaks and minutes moved this week.

## Privacy
Limber has no account and makes no internet connections. Your settings and stats stay on your own computer. See [PRIVACY.md](PRIVACY.md).

## Health and safety
Limber offers gentle stretches and light exercise for general wellbeing. It isn't medical advice, and it doesn't replace advice from a doctor or physiotherapist. The first time it opens, Limber shows this guidance, and you can find it again any time under Settings > Health guidance.

- Check with a health professional first if you have pain, an injury or a condition affecting your joints, muscles, back or neck; have had recent surgery or a joint replacement; are pregnant or have recently given birth; or have a heart condition, high blood pressure, osteoporosis, or problems with balance or dizziness.
- Stretch to a mild, comfortable tension, never to pain, and don't bounce.
- Stop straight away if you feel pain, dizziness or faintness, chest pain, unusual breathlessness, or numbness or tingling. If symptoms don't go away, get medical advice (in the UK, NHS 111). In an emergency, call your local emergency number (999 in the UK).

## Where the moves come from
Most of Limber's moves follow public guidance from the NHS and other health organisations, and each one shows its source while you do it. Moves without a specific source are marked as such, worded gently, and carry a caution where needed. Sources used:

- NHS: [sitting](https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/sitting-exercises/), [flexibility](https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/flexibility-exercises/), [strength](https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/strength-exercises/) and [balance](https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/balance-exercises/) exercises, and [common posture mistakes and fixes](https://healthwell.eani.org.uk/node/2901)
- NHS hospital physiotherapy leaflets: [Oxford University Hospitals](https://research.ndorms.ox.ac.uk/prove/exercises.php), [Berkshire Healthcare](https://www.berkshirehealthcare.nhs.uk/media/168318/thoracic_back_pain_leaflet.pdf), [South Tees](https://www.southtees.nhs.uk/?p=29944), [Leeds Teaching Hospitals](https://www.leedsth.nhs.uk/patients/resources/physiotherapy-exercises-for-breast-pain-with-chest-wall-musculoskeletal-symptoms/), [Cambridge University Hospitals](https://www.cuh.nhs.uk/patient-information/stretches-back-pain-management-programme/) and [University Hospitals Coventry and Warwickshire](https://www.uhcw.nhs.uk/download/clientfiles/files/Patient%20Information%20Leaflets/Clinical%20Support%20Services/Therapies/Physiotherapy/Exercise%20Handbook.pdf)
- [Versus Arthritis](https://versusarthritis.org/about-arthritis/exercising-with-arthritis/exercises-for-healthy-joints/exercises-for-the-back), the [British Heart Foundation](https://www.bhf.org.uk/heart-matters-magazine/activity/chair-based-exercises) and [HealthLink BC](https://www.healthlinkbc.ca/healthwise/chest-and-shoulder-stretch)

Limber's moves have not been reviewed by a physiotherapist.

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
