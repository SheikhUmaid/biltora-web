# Biltora web

React + Vite website:

- `/`: public landing page (features, how it works, both apps with Google Play / App Store badges, pricing, FAQ).
- `/login`: engineer login with a Biltora On-site account.
- `/account`: plan status and payment. Engineers buy the **Unlimited** plan here
  (₹999 / 30 days, Razorpay one-time payment, no auto-debit).

## Store links

Set these in `web/.env` (see `.env.example`), then rebuild:

| Variable | Default |
| --- | --- |
| `VITE_PLAY_ONSITE_URL` / `VITE_PLAY_INSIGHT_URL` | Play listing for `com.biltora.contractor` / `com.biltora.client` |
| `VITE_APPSTORE_ONSITE_URL` / `VITE_APPSTORE_INSIGHT_URL` | empty: the badge shows "Coming soon" |
| `VITE_APK_ONSITE_URL` / `VITE_APK_INSIGHT_URL` | current S3 APKs; set empty to hide "Or download the Android APK" |
| `VITE_CONTACT_EMAIL` | empty: no contact link |

Free accounts can own 1 project. The API enforces this (`POST /api/projects` → 403
`PROJECT_LIMIT`); the mobile app only shows "Project limit reached" and never mentions payment.

## Run locally

1. Backend: add your Razorpay test keys to `backend/.env` (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) and run `npm run dev` there (port 4000).
2. Here: `npm install`, then `npm run dev` → http://localhost:5173 (`/api` is proxied to port 4000).

## Production

- `VITE_API_URL=https://your-api.example.com/api npm run build`, then host `dist/` on any static host.
- The site uses client-side routes (`/login`, `/account`): configure the host to serve `index.html` for unknown paths
  (Netlify `_redirects`: `/* /index.html 200`; Vercel/Firebase/Nginx have an equivalent "SPA fallback" setting).
- Add the site's origin to `CORS_ORIGIN` in `backend/.env` if it isn't `*`.
- Recommended: Razorpay Dashboard → Webhooks → URL `https://your-api.example.com/api/billing/webhook`,
  event `order.paid`, and put the secret in `RAZORPAY_WEBHOOK_SECRET`. This credits the plan even if the
  browser closes right after paying.

## API used (`/api/billing`, engineers only)

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/status` | plan, expiry, projects used / free limit |
| POST | `/order` | create a ₹999 Razorpay order |
| POST | `/verify` | verify the checkout signature and add 30 days |
| GET | `/payments` | paid history |
| POST | `/webhook` | Razorpay webhook (signature-checked) |
