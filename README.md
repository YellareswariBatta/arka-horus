# Play Arena Ads website

A static, mobile-friendly site (orange theme) where businesses can request IT or non-IT advertising slots on the arena's LCD and TV screens. It costs nothing to run.

## Set-up (about 5 minutes)

1. **Email alerts (free):** go to <https://web3forms.com>, enter the email address you want alerts sent to, and copy the access key they email you. Paste it into `config.js` as `web3formsKey`. Each enquiry then arrives in your inbox, so you can read it in your phone's mail app. The free plan allows about 250 submissions a month.
2. **WhatsApp:** put your number in `config.js` as `whatsappNumber` (country code plus number, digits only, e.g. `447123456789`). The green button, the hero button and the "Send via WhatsApp instead" form button all open a chat to this number, and the last one pre-fills the enquiry details.
3. **Arena name:** set `arenaName` in `config.js`.

## Test locally

Open `index.html` in a browser (or run `npx serve`).

## Publish for free

Any of these works, since the site is only static files:
- **Netlify Drop:** drag the folder onto <https://app.netlify.com/drop>.
- **GitHub Pages:** push the repo, then Settings → Pages → deploy from `main`.
- **Cloudflare Pages:** connect the repo, no build command needed.

## Notes

- The Web3Forms access key is designed to be public in front-end code. In the Web3Forms dashboard you can restrict it to your site's domain.
- The form collects business contact details (personal data under UK GDPR). Consider adding a privacy notice link before going live.
