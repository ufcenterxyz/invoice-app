import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserId, unauthorizedResponse } from '@/lib/auth-utils';
import { prisma } from '@/lib/prisma';

// GET - List all invoices for current user
export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const invoices = await prisma.invoice.findMany({
      where: { userId },
      include: {
        company: true,
        customer: true,
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(invoices);
  } catch (error) {
    console.error('Error fetching invoices:', error);
    return NextResponse.json({ error: 'Failed to fetch invoices' }, { status: 500 });
  }
}

// POST - Create new invoice
export async function POST(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const data = await request.json();
    const companyId = Number(data.companyId);
    const customerId = Number(data.customerId);

    if (!data.invoiceDate || !data.dueDate) {
      return NextResponse.json({ error: 'Invoice date and due date are required' }, { status: 400 });
    }

    if (!Number.isFinite(companyId) || !Number.isFinite(customerId)) {
      return NextResponse.json({ error: 'Invalid company or customer' }, { status: 400 });
    }

    const company = await prisma.company.findFirst({
      where: { id: companyId, userId },
    });

    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    const customer = await prisma.customer.findFirst({
      where: { id: customerId, userId },
    });

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    const rawItems = Array.isArray(data.items) ? data.items : [];
    const items = rawItems
      .map((item: any) => {
        const amount = Number(item.amount);
        return {
          description: String(item.description ?? '').trim(),
          quantity: Number(item.quantity),
          amount: Number.isFinite(amount) ? Math.round(amount * 100) / 100 : amount,
        };
      })
      .filter((item: any) => item.description);

    if (items.length === 0 || items.some((item: any) => !Number.isFinite(item.quantity) || !Number.isFinite(item.amount) || item.quantity <= 0)) {
      return NextResponse.json({ error: 'Invalid invoice items' }, { status: 400 });
    }

    const subtotalCents = items.reduce((sum: number, item: any) => {
      const amountCents = Math.round(item.amount * 100);
      return sum + amountCents * item.quantity;
    }, 0);
    const subtotal = subtotalCents / 100;
    
    const invoice = await prisma.$transaction(async (tx) => {
      const tempInvoiceNumber = `INV-TEMP-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const created = await tx.invoice.create({
        data: {
          userId,
          invoiceNumber: tempInvoiceNumber,
          invoiceDate: new Date(data.invoiceDate),
          dueDate: new Date(data.dueDate),
          companyId,
          customerId,
          subtotal,
          total: subtotal,
          currency: data.currency || 'CNY',
          status: data.status || 'draft',
          includeStamp: data.includeStamp || false,
          signatureDate: data.signatureDate ? new Date(data.signatureDate) : null,
          items: {
            create: items.map((item: any) => ({
              description: item.description,
              quantity: item.quantity,
              amount: item.amount,
            })),
          },
        },
      });

      const invoiceNumber = `INV-${String(created.id).padStart(5, '0')}`;

      return tx.invoice.update({
        where: { id: created.id },
        data: { invoiceNumber },
        include: {
          company: true,
          customer: true,
          items: true,
        },
      });
    });
    
    return NextResponse.json(invoice);
  } catch (error) {
    console.error('Error creating invoice:', error);
    return NextResponse.json({ error: 'Failed to create invoice' }, { status: 500 });
  }
}
