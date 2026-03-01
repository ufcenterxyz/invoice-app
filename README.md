# Invoice Generator

A professional invoice generation and management system built with Next.js 15, HeroUI, Prisma, and MySQL.

## Features

- **Multi-Company Management**: Manage multiple companies with full CRUD operations
- **Company Profile Management**: Store company information, bank details, logo, and company stamp for each company
- **Customer Management**: Full CRUD operations for customer data
- **Invoice Creation**: Create and edit invoices with company and customer selection, plus dynamic line items
- **PDF Export**: Export invoices to PDF with optional company stamp/signature
- **Invoice Status Tracking**: Track invoice status (draft, finalized, paid, cancelled)
- **Modern UI**: Beautiful, responsive interface built with HeroUI and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript
- **UI Framework**: HeroUI v2, Tailwind CSS
- **Database**: MySQL 8 (via Docker)
- **ORM**: Prisma
- **PDF Generation**: jsPDF, html2canvas

## Getting Started

### Prerequisites

- Node.js 18+ 
- Docker (for MySQL database)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start MySQL database:**
   ```bash
   docker-compose up -d
   ```

3. **Run database migrations:**
   ```bash
   npx prisma migrate dev
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage Guide

### 1. Set Up Companies

First, go to the **Companies** page (formerly Profile) to:
- Add one or more companies
- For each company: add name, address, contact details
- Enter bank account details
- Upload company logo
- Upload company stamp/seal (for signatures)
- You can manage multiple companies and choose which one to use per invoice

### 2. Add Customers

Navigate to the **Customers** page to:
- Add new customers with their company information
- Edit or delete existing customers
- View all your customer records

### 3. Create Invoices

Go to the **Invoices** page to:
- Create new invoices
- **Select a company** (new: choose which company this invoice is from)
- Select a customer
- Set invoice and due dates
- Add multiple line items with descriptions, quantities, and amounts
- Toggle whether to include company stamp
- Set invoice status (draft, finalized, paid, cancelled)

### 4. Preview and Export

- Click "Preview" on any invoice to see how it will look
- Export to PDF with the "Export to PDF" button
- The PDF will include your company stamp if enabled

## Database Schema

The application uses the following main tables:

- **Company**: Stores company information and bank details (multiple companies supported)
- **Customer**: Customer information
- **Invoice**: Invoice headers with dates, totals, status, and company/customer references
- **InvoiceItem**: Individual line items for each invoice

**Relationships:**
- Company → Invoices (One-to-Many)
- Customer → Invoices (One-to-Many)
- Invoice → InvoiceItems (One-to-Many)

## Environment Variables

The application uses the following environment variable:

```
DATABASE_URL="mysql://root:rootpassword@localhost:3307/invoice_db"
```

This is configured in `.env` and `.env.local` files.

## Docker Configuration

The MySQL database runs in a Docker container. Configuration:

- **Port**: 3307 (mapped from container's 3306)
- **Database**: invoice_db
- **User**: root
- **Password**: rootpassword

To stop the database:
```bash
docker-compose down
```

To reset the database:
```bash
docker-compose down -v
npx prisma migrate reset
```

## API Routes

The application provides the following API endpoints:

### Company
- `GET /api/company` - Get company profile
- `POST /api/company` - Create/update company profile

### Customers
- `GET /api/customers` - List all customers
- `POST /api/customers` - Create new customer
- `GET /api/customers/[id]` - Get single customer
- `PUT /api/customers/[id]` - Update customer
- `DELETE /api/customers/[id]` - Delete customer

### Invoices
- `GET /api/invoices` - List all invoices
- `POST /api/invoices` - Create new invoice
- `GET /api/invoices/[id]` - Get single invoice
- `PUT /api/invoices/[id]` - Update invoice
- `DELETE /api/invoices/[id]` - Delete invoice

## Development

### Database Management

View the database in Prisma Studio:
```bash
npx prisma studio
```

Generate Prisma Client after schema changes:
```bash
npx prisma generate
```

Create a new migration:
```bash
npx prisma migrate dev --name migration_name
```

## Build for Production

```bash
npm run build
npm start
```

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.
