# Amazon 3D E-Commerce Store

A full-stack e-commerce platform with 3D product showroom.

## Tech Stack
- **Frontend**: Next.js 14, React Three Fiber, TailwindCSS, Stripe
- **Backend**: NestJS, Prisma ORM, PostgreSQL
- **Payments**: Stripe + Google Pay via Stripe
- **Analytics**: PostHog
- **Email**: Resend

## Getting Started

```bash
docker compose up -d
pnpm install
pnpm db:generate
pnpm --filter api prisma migrate dev --name init_postgres
pnpm db:seed
pnpm dev
```

## Routes

### Frontend
- `/` — Homepage
- `/shop` — Shop with search/filter
- `/product/[slug]` — Product detail + 3D viewer
- `/showroom` — 3D Showroom
- `/cart` — Cart
- `/checkout` — Checkout (Stripe)
- `/login` / `/register` — Auth
- `/account` — Account
- `/wishlist` — Wishlist
- `/orders` — Order history
- `/admin` — Admin dashboard
