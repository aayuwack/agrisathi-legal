# AgriSathi Legal Website — Work Summary

**Revision date:** 24 December 2026  
**Effective date retained:** 23 December 2026  
**Status:** Website routing and content prepared locally; not deployed. Legal documents remain drafts pending developer confirmation.

## Scope

Updated the static website in `D:\agrisathi-legal` only. The Flutter project was inspected read-only to confirm the described account deletion and backup behavior; no Flutter files were changed.

## Updated and added

- Updated `index.html` with links to all four public legal/support routes, accurate app behavior, support email and draft status. Publisher: Aayush Lamichhane (individual developer, based on the information shared; final confirmation still pending).
- Replaced the outdated policy, terms and contact content with directory-based pages:
  - `privacy-policy/index.html`
  - `terms/index.html`
  - `contact/index.html`
- Added `delete-account/index.html` with in-app deletion instructions and a functional email request link to `agrisathi18@gmail.com`.
- Preserved compatibility by changing the former `privacy-policy.html`, `terms.html` and `contact.html` pages into redirects to the new directory routes.
- Added `.nojekyll` for GitHub Pages.
- Rewrote `README.md` and this summary to document current behavior, deployment conditions and validations.
- Kept the existing stylesheet, branding, logo, typography, palette, general page layout and responsive breakpoints.

## Policy and Terms corrections

- Describe Google Sign-In and Firebase Authentication, and profile name, email and photo where available.
- Describe the local Drift/SQLite agriculture, poultry and financial records, and clearly state Firebase account deletion leaves those local records intact.
- Describe JSON backup v2 (all ten tables), v1 backward compatibility, merge and replace restore, and Android share-sheet behavior. No cloud synchronization or automatic cloud backup is claimed.
- Describe account deletion, reauthentication if required, and sign-in session cleanup after successful deletion.
- Cover user-selected backup destinations, data storage/security without unverified encryption promises, third-party authentication providers, retention and deletion without inventing periods or guarantees.
- Identify adult farmers and farm owners, not children, as the confirmed intended audience.
- Display a single **Important Notice — Pending Final Verification** notice on all five rendered pages, stating that the documents are provisional and will be finalized once the developer confirms the pending items. The detailed pending list in `privacy-policy/index.html` covers Firebase/Google OAuth configuration, services in the signed production release (without assuming use from dependencies), final legal policy review (retention, deletion, backup and third-party processing), and publisher final confirmation. The adult audience is confirmed. The effective date remains **23 December 2026**; the website revision's last-updated date is **24 December 2026**.

## Account deletion page

The page provides:

- AgriSathi identification and the package ID.
- A direct in-app account deletion route with possible Google reauthentication.
- Email-based request instructions and a `mailto:` request link for `agrisathi18@gmail.com`.
- Information to include, account-ownership verification expectations and what happens after receipt.
- A clear distinction between Firebase Authentication account deletion and local SQLite data removal.
- Instructions to clear Android app storage or uninstall separately, plus a warning about unbacked-up records and separately saved backup files.
- No invented publisher address, processing deadline or retention exception.

The page does not automatically delete accounts and contains no fake form or website backend. No fixed request-processing timeline is confirmed.

## Account Deletion Request form (25 December 2026 revision)

- Added `delete-account.html` with the **Request Account Deletion** page, AgriSathi branding, Privacy Policy and Home links, the pending-verification notice, preserved deletion-process guidance, and a styled responsive deletion request form (registered email, optional full name, optional reason dropdown, optional comments, required confirmation checkbox).
- Added `js/delete-account.js` for custom accessible validation, honeypot / minimum fill-time / cooldown spam checks, and Formspree AJAX submission to the developer's `agrisathi18@gmail.com` inbox. The endpoint is configured with a documented `YOUR_FORM_ID` placeholder in both `js/delete-account.js` and the form's `action` attribute; success is shown only after the form service confirms submission. A `mailto:` fallback is offered on errors or when unconfigured.
- Extended `css/style.css` additively with form, status, process-list and responsive styles using the existing AgriSathi palette.
- Replaced `delete-account/index.html` with a compatibility redirect to `../delete-account.html` and updated internal links to point directly to the new page.
- Documented Formspree setup and destination email configuration in `README.md`.

## Deployment and repository status

The four directory routes have their own `index.html` files, and internal page links point to those routes. The existing `.html` pages redirect for compatibility. `.nojekyll` is present.

The website folder is not a standalone Git repository: its parent `D:\` repository is associated with `BattiNala/mobile-app`, and the website folder is untracked there. No files were staged or pushed. The site has not been published; no live URL is claimed. See `README.md` for a safe separate-repository GitHub Pages procedure.

## Validation performed

Local tests checked five rendered pages, all internal paths and anchors, canonical URLs, titles, descriptions, CSS and image paths, and all 17 `mailto:` links. Fifteen requests to a temporary local HTTP server resolved successfully, including all public directory routes, compatibility paths, CSS, logo and `.nojekyll`. Browser checks at 360, 768 and 1280 pixels found no horizontal overflow on the home page or any of the four public pages; all page titles and logos loaded. GitHub Pages HTTPS deployment and remote availability cannot be validated until the owner approves and publishes the site.
