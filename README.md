# Invoice App

[中文](./README.zh.md)

> 🤖 This project was built entirely through AI-assisted conversations using [Verdent](https://www.verdent.ai/). 100% of the code was generated via dialogue with Verdent AI.

A professional invoice generation and management system built with Next.js 15, HeroUI, Prisma, and MySQL.

![MIT License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- **Multi-Company Management** — Create and manage multiple companies with logos, stamps, and bank details
- **Customer Management** — Full CRUD operations for customer records
- **Invoice Creation** — Create invoices with company/customer selection and dynamic line items
- **PDF Export** — Export professional invoices to PDF with optional company stamp/signature
- **Invoice Status Tracking** — Track invoice lifecycle: Draft → Finalized → Paid / Cancelled
- **Multi-Currency Support** — Create invoices in different currencies
- **Google OAuth** — Secure authentication via Google account
- **Responsive UI** — Beautiful, modern interface built with HeroUI and Tailwind CSS

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15 (App Router), React 18, TypeScript |
| **UI** | HeroUI v2, Tailwind CSS |
| **Auth** | NextAuth.js v5 (Auth.js), Google OAuth |
| **Database** | MySQL 8 (via Docker) |
| **ORM** | Prisma |
| **PDF** | jsPDF, html2canvas |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) & Docker Compose
- [Yarn](https://yarnpkg.com/) package manager
- A [Google OAuth](https://console.cloud.google.com/) application (Client ID & Secret)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/ufcenterxyz/invoice-app.git
   cd invoice-app
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and fill in your actual values. See [Environment Variables](#-environment-variables) for details.

4. **Start the MySQL database**

   ```bash
   docker-compose up -d
   ```

5. **Run database migrations**

   ```bash
   npx prisma migrate dev
   ```

6. **Start the development server**

   ```bash
   yarn dev
   ```

7. **Open your browser** at [http://localhost:3000](http://localhost:3000)

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

| Variable | Description |
|----------|-------------|
| `MYSQL_ROOT_PASSWORD` | MySQL root password for Docker |
| `MYSQL_DATABASE` | Database name (default: `invoice_db`) |
| `MYSQL_USER` | Database user (default: `invoice_user`) |
| `MYSQL_PASSWORD` | Database user password |
| `MYSQL_PORT` | Host port for MySQL (default: `3307`) |
| `DATABASE_URL` | Prisma database connection string |
| `AUTH_SECRET` | NextAuth.js secret key (generate with `openssl rand -base64 32`) |
| `AUTH_URL` | Application URL (default: `http://localhost:3000`) |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret |

## 📡 API Reference

### Company

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/company` | List all companies |
| `POST` | `/api/company` | Create a new company |
| `GET` | `/api/company/[id]` | Get company by ID |
| `PUT` | `/api/company/[id]` | Update company |
| `DELETE` | `/api/company/[id]` | Delete company |

### Customers

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/customers` | List all customers |
| `POST` | `/api/customers` | Create a new customer |
| `GET` | `/api/customers/[id]` | Get customer by ID |
| `PUT` | `/api/customers/[id]` | Update customer |
| `DELETE` | `/api/customers/[id]` | Delete customer |

### Invoices

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/invoices` | List all invoices |
| `POST` | `/api/invoices` | Create a new invoice |
| `GET` | `/api/invoices/[id]` | Get invoice by ID |
| `PUT` | `/api/invoices/[id]` | Update invoice |
| `DELETE` | `/api/invoices/[id]` | Delete invoice |

### Upload

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/upload` | Upload file (logo/stamp) |

## 🗄 Database Schema

The application uses the following main tables:

- **Company** — Company info, bank details, logo, and stamp
- **Customer** — Customer contact and address info
- **Invoice** — Invoice header with dates, totals, status, currency
- **InvoiceItem** — Individual line items per invoice

**Relationships:**

```
Company (1) ──→ (N) Invoice
Customer (1) ──→ (N) Invoice
Invoice (1) ──→ (N) InvoiceItem
User (1) ──→ (N) Company, Customer, Invoice
```

## 🐳 Docker

Start the database:

```bash
docker-compose up -d
```

Stop the database:

```bash
docker-compose down
```

Reset the database (⚠️ destroys all data):

```bash
docker-compose down -v
npx prisma migrate reset
```

View database with Prisma Studio:

```bash
npx prisma studio
```

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📄 License

[MIT](./LICENSE) © 2026 ufcenterxyz

---

Built with ❤️ and [Verdent AI](https://www.verdent.ai/)
