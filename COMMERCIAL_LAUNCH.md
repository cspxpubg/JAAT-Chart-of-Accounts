# JAAT commercial launch — staging branch

This branch adds a separate marketing page under `website/`; it does not change the existing app or the default `main` branch.

## Preview locally
Open `website/index.html` in a browser. The **Open app demo** links point to the existing root `index.html`.

## What is intentionally not enabled
- No AdSense/AdMob publisher IDs or ad scripts have been inserted.
- No payment gateway, subscription enforcement, login, or cloud sync has been invented.
- No paid price is displayed as an active offer.
- No changes have been made to existing cash, attendance, employee, or backup logic.

## Before public launch
1. Test the demo with disposable/sample data on Android and desktop.
2. Decide the legal operator name, support email, and customer support process.
3. Decide whether the first product is a one-time paid download or subscription.
4. For a multi-customer online product, implement separate authenticated accounts and server-side data isolation; the current app is device-local.
5. Review backup/restore, security, data deletion and recovery on real devices.
6. If using AdSense, apply with an eligible website and add the actual publisher code only after approval. If using AdMob, integrate it into the Android app and follow Play/AdMob policies. Keep ads away from sensitive cash-entry and payment flows.
7. Complete privacy, terms, refund and support pages before collecting payments or personal data.
8. Enable GitHub Pages only after reviewing the staging page and approving publication.

## Deployment suggestion
GitHub Pages can publish the `website/` folder from this branch after selecting it in repository Settings → Pages (if the repository's Pages settings support that source). This is a preview/staging page, not a live payment-enabled storefront.
