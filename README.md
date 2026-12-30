# VitalDrop Client

Next.js 14 App Router frontend for the VitalDrop Blood Donation Application.

## Design Identity

- Deep Green `#10231F`, Emerald Green `#16A36A`, Blood Red `#E5484D`, Soft White `#F5F7F6`
- Branding: **VitalDrop** — "Donate Blood, Save Lives Together"
- Local assets in `public/images/` (`logo.svg`, `blood-donation-illustration.svg`)

## Setup

```bash
cd client
npm install
cp .env.example .env.local
npm run dev   # http://localhost:3000
```

Checks:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # next lint
npm run build       # production build
npm start
```

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend URL, default `http://localhost:5000` |
| `NEXT_PUBLIC_APP_URL` | Frontend URL, default `http://localhost:3000` |
| `IMAGEBB_API_KEY` | Optional avatar uploads |
| `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` | Optional; checkout is created server-side |

## Pages

**Public:** `/`, `/auth/login`, `/auth/register`, `/donation-requests`,
`/donation-requests/[id]`, `/search-donors`, `/funding`, `/chatbot`,
`/payment-success`, `/payment-cancelled`

**Donor:** `/donor/dashboard`, `/donor/profile`, `/donor/requests`,
`/donor/requests/create`, `/donor/requests/[id]/edit`, `/payment`, `/payment-history`

**Admin:** `/admin/dashboard`, `/admin/users`, `/admin/requests`, `/admin/funding`

**Volunteer:** `/volunteer/dashboard`, `/volunteer/requests`

Authentication uses an `httpOnly` cookie set by the backend. Next.js middleware
protects private routes, and each dashboard enforces role-based permissions via
`/api/auth/me`, so sessions persist across page refreshes.

Payments are handled exclusively by Stripe Checkout: the browser redirects to a
server-created session and success is verified on the server.
