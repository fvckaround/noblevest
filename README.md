# NobleVest

Crypto investment platform. Next.js 15 (App Router) + Tailwind v4 + MongoDB (Mongoose) + Resend.
Brand colours: blue and white. This is a standalone project, fully separate from any other site.

## Quick start (Windows CMD)

```
npm install
copy .env.example .env.local
```

Edit `.env.local` (MongoDB URI, JWT_SECRET, Resend key, ADMIN_EMAIL / ADMIN_PASSWORD), then:

```
npm run seed
npm run dev
```

Open http://localhost:3000

- User area: `/signup`, `/login`, `/dashboard`
- Admin panel (separate login and separate cookie): `/admin/login`
- `npm run seed` creates 3 plans (Starter / Growth / Elite), sample wallets and the admin account (from ADMIN_EMAIL / ADMIN_PASSWORD).
  Running it again resets the admin password back to ADMIN_PASSWORD.
- Even without the seed, signing in at `/admin/login` with ADMIN_EMAIL + ADMIN_PASSWORD creates the admin on first use.

## Features
- Signup with email OTP (Resend), login, forgot/reset password, separate admin login
- Deposits / withdrawals are pending until the admin approves (withdrawals hold funds, refunded on rejection)
- Admin manages wallets, plans, users (credit/debit, suspend, delete), KYC, investments, transactions
- Investments pay capital + profit automatically at maturity
- Referral: 5% bonus when the referred user's first deposit is approved
- KYC front/back ID upload with admin review
- In-app notifications and email notifications (user + admin alerts)
- Landing page: hero, live crypto ticker (40 coins), plans from DB, 10 testimonials, FAQ, social-proof popup (100 events), Google Translate (80+ languages), Smartsupp chat (set NEXT_PUBLIC_SMARTSUPP_KEY)
- Legal pages, contact form, public plans page

## Deploying to Vercel
Set these environment variables: MONGODB_URI (Atlas), JWT_SECRET, NEXT_PUBLIC_APP_URL, RESEND_API_KEY, RESEND_FROM, ADMIN_EMAIL, ADMIN_PASSWORD, NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_SMARTSUPP_KEY.
In MongoDB Atlas allow network access (0.0.0.0/0) for Vercel, then run `npm run seed` once with the Atlas URI in `.env.local`.
After the first successful admin login, change the password in /admin/settings.
