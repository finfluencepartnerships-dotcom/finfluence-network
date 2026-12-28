# Finfluence Network

Finance-focused creator network website built with Next.js, Supabase and Resend. Public pages cover the network, services, brands, creators, contact details and legal information. Brand inquiries, creator applications and contact messages are validated server-side and stored in Supabase.

## 1. Requirements
- Node.js 20+
- Supabase project
- Resend account and verified sending domain
- Vercel account (deployment)

## 2. Install
```bash
npm install
cp .env.example .env.local
npm run dev
```

## 3. Configure Supabase
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` to the project URL.
4. Set `SUPABASE_SERVICE_ROLE_KEY` to the service-role key. This key is server-only and must never be prefixed with `NEXT_PUBLIC_` or exposed to the browser.

## 4. Configure email
1. Verify a sending domain in Resend.
2. Set `RESEND_API_KEY`, `BUSINESS_EMAIL` and `NOTIFICATION_FROM` to your Resend key, notification recipient and verified sender.
3. If Resend is unavailable or not configured, submissions still save to Supabase; the server logs the notification failure.

## 5. SEO and deployment
- The canonical site URL, metadata, sitemap and robots policy currently use `https://finfluence-network.vercel.app`.
- Configure the same Supabase and Resend environment variables in the Vercel project settings before expecting public form submissions and notification delivery.
- Review the privacy policy, terms and disclaimer with an appropriate legal professional before relying on them for your business.

## Backend scope note
Public form submission APIs are implemented and write to Supabase using the server-only service role. This package includes the database foundation for creator, lead, campaign and portfolio management. A production admin dashboard with secure login, role-based CRUD endpoints, rate limiting, CAPTCHA and file upload workflows still needs to be implemented and security-tested before treating the system as production-ready. Do not expose service role keys or enable public table writes.

## Routes
- `/` home
- `/about`
- `/services`
- `/brands`
- `/creators`
- `/contact`
- `/privacy`
- `/terms`
- `/disclaimer`

API:
- `POST /api/brand-inquiry`
- `POST /api/creator-application`
- `POST /api/contact`
Finfluence Network Website Deployment
