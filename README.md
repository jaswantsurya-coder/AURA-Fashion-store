# AURA: Architectural 3D Fashion Archive

A premium, design-forward e-commerce platform featuring immersive 3D showrooms and high-fidelity editorial curation.

## 🏺 Localhost Development Links

The application is configured for a professional local environment:

- **Storefront (AURA):** [http://localhost:3000](http://localhost:3000)
- **Archive Explorer (Shop):** [http://localhost:3000/shop](http://localhost:3000/shop)
- **Immersive Selection (3D Showroom):** [http://localhost:3000/showroom](http://localhost:3000/showroom)
- **API Documentation:** [http://localhost:4000](http://localhost:4000)

---

## 🛠 Tech Stack
- **Frontend**: Next.js 14, React Three Fiber (3D), TailwindCSS
- **Backend**: NestJS, Prisma ORM, PostgreSQL
- **Aesthetic**: Premium Editorial (Playfair Display, Tactile Cream & Deep Emerald)
- **Analytics**: PostHog
- **Infrastructure**: Turborepo

## 🚀 Getting Started

Ensure Docker is running, then execute the following:

```bash
docker compose up -d
pnpm install
pnpm db:generate
pnpm --filter api prisma migrate dev --name init_aura
pnpm db:seed
pnpm dev
```

---

© 2024 AURA. SUSTAINABLY CRAFTED FOR THE MODERN ARCHITECTURAL HOME.
