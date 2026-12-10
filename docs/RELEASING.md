# Putting Limber on GitHub and publishing releases

This guide uses **GitHub Desktop**, a free app that uploads your files for you (including the hidden `.github` folder that makes the automatic builds work). Steps marked once you only do the first time.

## Part 1: Create the project on GitHub (once)

1. **Get a personal GitHub account.** Go to github.com and sign in or sign up with your *personal* email, not your work account, so the project belongs to you rather than your employer's organisation.
2. **Install GitHub Desktop** from desktop.github.com, open it and sign in with that personal account.
3. **Unzip the project.** Double-click `limber-desk-breaks.zip`. Put the `limber-desk-breaks` folder somewhere you'll keep it, such as your Documents folder.
4. **Add it to GitHub Desktop.** File > Add Local Repository… > Choose… > pick the `limber-desk-breaks` folder > Add Repository. It will say the folder isn't a Git repository yet: click **create a repository**, leave the settings as they are, and click **Create Repository**.
5. **Publish it.** Click **Publish repository** at the top.
   - Name: `limber-desk-breaks`
   - **Untick** "Keep this code private" (friends need to see the downloads).
   - Organisation: **None** (your personal account, not your work organisation).
   - Click **Publish Repository**.
6. **Check it worked.** Repository > View on GitHub. You should see the README with the Limber picture, and a `.github` folder in the file list.

## Part 2: Publish a release

A release is what friends download from. GitHub builds the Windows installer and both Mac apps for you, in about 10 to 15 minutes.

1. **Check the version.** In `package.json` the line `"version": "1.2.0"` must match the version shown in Settings (`Limber version 1.2.0` in `src/index.html`). They already match for this first release.
2. **Tag it.** In GitHub Desktop, open the **History** tab, right-click the newest entry and choose **Create Tag…**. Type `v1.2.0` (with the v) and click **Create Tag**.
3. **Send the tag to GitHub.** Click **Push origin** at the top. (If it only says "Fetch origin", use Repository > Push.)
4. **Watch the build.** On github.com, open your project's **Actions** tab. A run called "Build and release" starts. It has three parts: windows, mac and release. Wait until all three show a green tick.
5. **See the release.** Open the **Releases** link on the right of your project's main page. "Limber 1.2.0" lists three files: `Limber-Windows-Setup.exe`, `Limber-Mac-AppleSilicon.zip` and `Limber-Mac-Intel.zip`.

### Links to share
These always point to the newest release, so they never need changing:

- Project page (best for friends: it explains everything): `https://github.com/JEve84/limber-desk-breaks`
- Windows: `https://github.com/JEve84/limber-desk-breaks/releases/latest/download/Limber-Windows-Setup.exe`
- Mac, Apple silicon: `https://github.com/JEve84/limber-desk-breaks/releases/latest/download/Limber-Mac-AppleSilicon.zip`
- Mac, Intel: `https://github.com/JEve84/limber-desk-breaks/releases/latest/download/Limber-Mac-Intel.zip`

## Part 3: Releasing an update later

1. Ask Claude for the change. You'll get updated files: copy them into your `limber-desk-breaks` folder, replacing the old ones.
2. Make sure the version number is raised in **both** places (`package.json`, and "Limber version …" in `src/index.html`), for example `1.2.1`.
3. In GitHub Desktop, type a short summary (such as "Add rowing goal") bottom left, click **Commit to main**, then **Push origin**.
4. Tag it as in Part 2 with the new number (for example `v1.2.1`) and push again.

## If something goes wrong
- **A red cross in Actions:** click the failed run, then the red step, and copy the error message (or take a screenshot) to Claude.
- **"The tag is v1.2.1 but package.json says v1.2.0":** the version numbers don't match. Fix `package.json`, commit and push, then delete the tag (History > right-click the tag > Delete Tag) and tag again.
- **No `.github` folder on GitHub:** the build won't run. On a Mac, press Cmd+Shift+. in Finder to show hidden folders and check it's inside your project folder, then commit and push again.
