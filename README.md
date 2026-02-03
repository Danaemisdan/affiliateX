# AffiliateX

A modern affiliate marketing platform built with Next.js, Prisma, and PostgreSQL.

## Features

### Admin Dashboard
- Create and manage affiliate offers
- View platform statistics
- Manage employees, affiliates, and advertisers
- Monitor conversions and payouts

### Affiliate Dashboard
- Browse available offers
- Generate referral links
- Track clicks and conversions
- View earnings and payouts

### Advertiser Dashboard
- Create offers
- Monitor campaign performance
- Track conversions and ROI

### Employee Portal
- Access platform analytics
- Support tickets (coming soon)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: PostgreSQL (via Prisma ORM)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (or use Vercel Postgres)

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your DATABASE_URL

# Run Prisma migrations
npx prisma migrate dev

# Seed the database
npm run db:seed

# Start development server
npm run dev
```

Visit `http://localhost:3000`

## Project Structure

```
web-app/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard routes
│   ├── dashboard/         # Affiliate dashboard
│   ├── advertiser/        # Advertiser portal
│   ├── employee/          # Employee portal
│   └── api/               # API routes
├── components/            # React components
├── lib/                   # Utilities and Prisma client
├── prisma/               # Database schema and migrations
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed script
└── public/               # Static assets
```

## API Routes

- `GET /api/offers` - List all active offers
- `POST /api/offers` - Create new offer (admin)
- `GET /api/stats` - Platform statistics
- `GET /api/employees` - List employees
- `POST /api/employees` - Add employee

## Database Schema

- **User** - Base user model with role (ADMIN, AFFILIATE, ADVERTISER, EMPLOYEE)
- **Affiliate** - Affiliate-specific data
- **Advertiser** - Advertiser-specific data
- **Employee** - Employee-specific data
- **Offer** - Affiliate offers
- **Click** - Click tracking
- **Conversion** - Conversion tracking

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed Vercel deployment instructions.

Quick deploy:
1. Push to GitHub
2. Import to Vercel
3. Add Vercel Postgres
4. Run migrations
5. Done!

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run migrations
- `npm run db:seed` - Seed database
- `npm run db:studio` - Open Prisma Studio

## License

MIT
