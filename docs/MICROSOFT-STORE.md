# Publishing Limber on the Microsoft Store (hidden listing)

Why: the Store signs Limber for free, so Windows shows no "Windows protected your PC" warning, and it updates Limber automatically. With a hidden listing, nobody finds Limber by searching the Store; only people you give the link to can install it.

Do the GitHub guide (docs/RELEASING.md) first: GitHub builds the Store package for you.

Microsoft changes Partner Center's screens from time to time, so a button may be named slightly differently from below.

## Step 1: Create a free developer account (once)
1. Go to storedeveloper.microsoft.com and click **Get started for free**.
2. Choose **Individual developer**.
3. Sign in with a **personal** Microsoft account (an Outlook, Hotmail or Live address), not a work account. Individual accounts can't use work accounts.
4. Follow the identity check (usually a photo of ID and a selfie). You'll then land in Partner Center.

## Step 2: Reserve Limber's Store name (once)
1. In Partner Center, open **Apps and games** and click **+ New product > MSIX or PWA app**.
2. Type **Limber Desk Breaks** and click **Check availability**, then **Reserve product name**.
   - If it's taken, try another (for example "Limber Stretch Breaks") and tell Claude, because the name inside the app must match.

## Step 3: Copy the app's identity into package.json (once)
1. In your new product, open **Product management > Product identity**.
2. You'll see three values. Copy each one into `package.json` in your project folder, replacing the matching `PASTE_…` text inside the quotes:

   | Partner Center shows | Goes in package.json as |
   |---|---|
   | Package/Identity/Name (looks like `12345YourName.LimberDeskBreaks`) | `"identityName": "…"` |
   | Package/Identity/Publisher (starts with `CN=`) | `"publisher": "CN=…"` (paste the whole thing, including CN=) |
   | Package/Properties/PublisherDisplayName | `"publisherDisplayName": "…"` |

3. Commit and push in GitHub Desktop (summary: "Add Store identity").

## Step 4: Build the Store package
1. On github.com, open your project's **Actions** tab, click **Build and release** on the left, then **Run workflow > Run workflow**.
2. When it finishes (green tick), click the run. Under **Artifacts**, download **microsoft-store-package**.
3. Unzip it. Inside is `Limber-Store-1.2.0.appx`.

(Every tagged release from now on also builds this package. Find it on that release's Actions run.)

## Step 5: Fill in the submission
In Partner Center, open the product and click **Start submission**. Text to paste is in `store/listing.md`.

1. **Pricing and availability**
   - Markets: leave all markets, or choose only the countries your friends are in.
   - Visibility: **Public audience**.
   - Discoverability: **Make this product available but not discoverable in the Store**, then **Direct link only**.
   - Pricing: **Free**.
2. **Properties**
   - Category: **Health & fitness**.
   - Privacy policy URL, website and support contact: use the links in `store/listing.md` (put in your GitHub name).
   - Leave the other options as they are.
3. **Age ratings:** answer the questionnaire. Limber has no violence, no user chat, no purchases, shares no location or personal information, and isn't a web browser, so every answer is "No". Limber will get the lowest rating.
4. **Packages:** drag in `Limber-Store-1.2.0.appx`. If asked about the **runFullTrust** capability, paste the justification from `store/listing.md`.
5. **Store listings:** add **English (United Kingdom)**, then paste the description, features and search terms, and upload the four screenshots from `store/screenshots`, in order. The logo is optional (`store/logo-300.png`).
6. **Submission options:** if there's a "Notes for certification" box, paste the notes from `store/listing.md`.
7. Click **Submit to the Store**. Microsoft checks the app, which usually takes a few days. You'll get an email when it's published.

## Step 6: Share it
1. In Partner Center, open **Product management > Product identity** again and copy the **Store link** (it looks like `https://apps.microsoft.com/detail/9XXXXXXXXXXX`).
2. Open it on a Windows PC and check the **Install** or **Get** button works before sending it round. Some developers have found hidden listings don't show the web install button; if that happens, choose "Open in Store app" on that page, or tell Claude.
3. Send friends the link. They click **Get**, and Windows installs and updates Limber automatically.

## Updating the Store version
1. Release a new version as in docs/RELEASING.md, Part 3. The version number must be higher than the last one.
2. Download the new **microsoft-store-package** from that release's Actions run.
3. In Partner Center, click **Update** next to your last submission, replace the package under **Packages**, update "What's new" if you like, and submit.

## Good to know
- The Store version and the downloaded installer are separate apps with separate settings. Install one or the other, not both. If a friend switches to the Store version, uninstall the old Limber first (Settings > Apps > Installed apps > Limber > Uninstall).
- The Store version starts with Windows by default. People can turn that off in Windows **Settings > Apps > Startup**.
