# AgriSathi Legal Website

Static, dependency-free HTML pages for AgriSathi (`com.aayushlamichhane.agrisathi`). The site is prepared for the GitHub Pages project URL:

`https://aayuwack.github.io/agrisathi-legal/`

The website has **not** been pushed or published. Its legal pages display the **Important Notice — Pending Final Verification** notice because developer confirmations are outstanding.

## Website files

| Path | Purpose |
| --- | --- |
| `index.html` | Home page and links to all public documents |
| `privacy-policy/index.html` | Privacy Policy at `/privacy-policy/` |
| `terms/index.html` | Terms at `/terms/` |
| `delete-account.html` | Account Deletion Request page with the deletion request form at `/delete-account.html` |
| `delete-account/index.html` | Compatibility redirect from `/delete-account/` to `../delete-account.html` |
| `contact/index.html` | Support and privacy contact at `/contact/` |
| `privacy-policy.html`, `terms.html`, `contact.html` | Compatibility redirects to the directory-based pages |
| `css/style.css` | Existing responsive AgriSathi style, retained and extended with form styles |
| `assets/Agri Sathi.svg` | Existing logo, retained |
| `js/main.js` | Existing unused, dependency-free script, retained |
| `js/delete-account.js` | Client-side validation, spam protection and Formspree submission for the deletion request form |
| `.nojekyll` | Prevents GitHub Pages from processing the site with Jekyll |

All page assets and internal links use relative paths. Canonical URLs use the HTTPS GitHub Pages project base. No external fonts or runtime CDN assets are required.

## Public URLs

- Home: `https://aayuwack.github.io/agrisathi-legal/`
- Privacy Policy: `https://aayuwack.github.io/agrisathi-legal/privacy-policy/`
- Terms: `https://aayuwack.github.io/agrisathi-legal/terms/`
- Request Account Deletion: `https://aayuwack.github.io/agrisathi-legal/delete-account.html`
- Contact: `https://aayuwack.github.io/agrisathi-legal/contact/`

GitHub Pages serves each directory's `index.html`, so the directory paths do not depend on extensionless-file fallback behavior. The old `.html` pages redirect to their directory routes, and `/delete-account/` redirects to `delete-account.html`.

## Account deletion request form setup (required)

The static site has no backend server. The form uses [Formspree](https://formspree.io/) to deliver requests to `agrisathi18@gmail.com`:

1. Create a free Formspree form and set its destination / notification email to **`agrisathi18@gmail.com`**.
2. Copy the form ID from the Formspree dashboard.
3. Replace `YOUR_FORM_ID` in **both** places:
   - `FORMSPREE_ENDPOINT` near the top of `js/delete-account.js`
   - the `action="https://formspree.io/f/YOUR_FORM_ID"` attribute on `<form id="deletion-request-form">` in `delete-account.html` (no-JavaScript fallback)
4. Test the live form once and confirm the request arrives at `agrisathi18@gmail.com`.

Until both placeholders are replaced, the form **will not submit** and will display an error with a direct `mailto:` fallback to `agrisathi18@gmail.com`. It never shows a success message unless the form service confirms a successful submission. No API keys, passwords or secret credentials are placed in frontend code; the Formspree form ID is a public form endpoint.

The form validates the required registered email address and confirmation checkbox, includes a honeypot and minimum fill-time / cooldown checks for basic spam protection, and sends `_subject` and `_replyto` fields with each submission.

## Application behavior described

- Google Sign-In uses Firebase Authentication. Name, email address and profile photo may be available from the signed-in profile.
- Farm and agriculture records, poultry management records, and financial/expense records are stored in the local Drift/SQLite database. Firebase account deletion does not automatically delete this local data.
- JSON backup format v2 supports all ten Drift tables, reads v1 backups, and has merge and replace restore modes. Export is handed to Android's share sheet; the destination chosen by the user may store or transmit the file.
- There is no claim of automatic cloud backup or synchronization.
- Firebase Authentication account deletion is implemented, with Google reauthentication when required and session cleanup following successful deletion. Local farm and poultry records are preserved. The webpage itself does not delete accounts. Deletion requests are delivered through Formspree to `agrisathi18@gmail.com` with a `mailto:` fallback; there is no custom backend server.
- The intended audience is adult farmers and farm owners, not children (confirmed).
- Publisher: Aayush Lamichhane, listed as an individual developer based on the information shared; final confirmation is still pending. Support: `agrisathi18@gmail.com`.

## Pending final verification

All five main rendered pages display the same **Important Notice — Pending Final Verification** notice stating that the legal documents are provisional. The following items still require developer confirmation:

1. **Firebase and Google OAuth configuration:** actual Firebase Authentication configuration and Google OAuth settings, including requested permissions/scopes.
2. **Firebase services in the production release:** which services are enabled and used in the signed release build (for example Analytics, Crashlytics, Firestore, Cloud Storage and Cloud Messaging). A dependency in the project is not treated as evidence that a service is used.
3. **Final legal policy review:** that the Privacy Policy, Terms & Conditions and Account Deletion page accurately describe actual app behavior, including data retention, deletion procedures, backup handling and third-party data processing. No retention periods, security guarantees or legal commitments are invented.
4. **Publisher identity:** Aayush Lamichhane as an individual developer, based on the information shared; final confirmation is still pending.

Do not remove the notice or treat these documents as final before those confirmations are complete, and do not submit the policy to Google Play as final. No fixed deletion-processing timeline or retention period is claimed.

## Repository and deployment preparation

The website folder is not a standalone Git repository. The enclosing `D:\` Git repository currently has remote `BattiNala/mobile-app`; the website files are untracked there. Do not stage or push this website from that enclosing repository, and do not push or publish without approval.

After approval:

1. Create or use the intended public repository `aayuwack/agrisathi-legal`.
2. Clone that repository into a separate clean folder, then copy the website's files and directories into its root. Copy `.nojekyll` explicitly because it is a hidden file.
3. Review the destination's Git status. Commit and push only the approved website files to the intended repository.
4. In GitHub, open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and the `/ (root)` folder, then save.
5. Enable **Enforce HTTPS** when that option is available.
6. After GitHub reports a successful Pages deployment, verify every public URL above over HTTPS, including the logo and stylesheet. The website has not been published or tested remotely yet.

Example PowerShell copy commands after cloning to a separate destination:

```powershell
$source = 'D:\agrisathi-legal'
$destination = 'C:\work\agrisathi-legal'
Get-ChildItem -Force $source | Where-Object { $_.Name -ne '.nojekyll' } |
  Copy-Item -Destination $destination -Recurse -Force
Copy-Item -LiteralPath "$source\.nojekyll" -Destination $destination -Force
git -C $destination status --short
```

Do not run commit or push commands until the destination, changes and publication are explicitly approved.

## Local preview and checks

Start a static server from PowerShell:

```powershell
python -m http.server 8000 --directory D:\agrisathi-legal
```

Open `http://localhost:8000/` and test the page routes listed above, including `delete-account.html` and the `/delete-account/` redirect. The page routes, relative assets, internal links, form validation and error handling, mailto links, mobile layout and local HTTP responses should be checked before deployment. `WORK_SUMMARY.md` records the checks performed for this revision.

## Scope and sensitive files

This update changes website files only. It does not modify the Flutter project, deploy the site, or configure Firebase/Google Cloud. Do not add Firebase configuration files, API keys, keystores, signing credentials or passwords to this static website.
