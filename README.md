# Finfluence Network — Full-stack starter

A complete Next.js website foundation for Finfluence Network with:
- Premium responsive public website
- Brand inquiry, creator application and contact forms
- Supabase PostgreSQL schema
- Server-side validation and submission API routes
- Resend email notification integration
- Admin-ready data model and RLS baseline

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
3. Copy Project URL and anon key into `.env.local`.
4. Copy service role key into `SUPABASE_SERVICE_ROLE_KEY` only on the server. Never expose it in browser code.
5. Add your production site URL to Supabase Auth URL configuration if using Auth later.

## 4. Configure email
1. Verify a domain in Resend.
2. Change `notifications@YOUR_VERIFIED_DOMAIN.com` in `lib/email.ts` to an address on that verified domain.
3. Add `RESEND_API_KEY` and `BUSINESS_EMAIL` to `.env.local`.

## 5. Important launch checklist
- Replace placeholder email and social URLs.
- Configure real domain and DNS.
- Add rate limiting / CAPTCHA to public forms before production.
- Set up admin authentication and role checks before enabling any admin CRUD routes.
- Review RLS policies with your security requirements.
- Replace starter legal copy with policies reviewed for your actual business.
- Test all forms and email delivery in staging.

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
