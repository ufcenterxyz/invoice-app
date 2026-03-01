import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserId, unauthorizedResponse } from '@/lib/auth-utils';
import { prisma } from '@/lib/prisma';

// GET - Get single invoice
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const { id } = await params;
    const invoice = await prisma.invoice.findFirst({
      where: { id: parseInt(id), userId },
      include: {
        company: true,
        customer: true,
        items: true,
      },
    });
    
    if (!invoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }
    
    return NextResponse.json(invoice);
  } catch (error) {
    console.error('Error fetching invoice:', error);
    return NextResponse.json({ error: 'Failed to fetch invoice' }, { status: 500 });
  }
}

// PUT - Update invoice
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const { id } = await params;
    const data = await request.json();
    const invoiceId = parseInt(id);

    if (!data.invoiceDate || !data.dueDate) {
      return NextResponse.json({ error: 'Invoice date and due date are required' }, { status: 400 });
    }

    const existingInvoice = await prisma.invoice.findFirst({
      where: { id: invoiceId, userId },
    });

    if (!existingInvoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    const companyId = Number(data.companyId);
    const customerId = Number(data.customerId);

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
      await tx.invoiceItem.deleteMany({
        where: { invoiceId },
      });

      return tx.invoice.update({
        where: { id: invoiceId },
        data: {
          invoiceDate: new Date(data.invoiceDate),
          dueDate: new Date(data.dueDate),
          companyId,
          customerId,
          subtotal,
          total: subtotal,
          currency: data.currency || 'CNY',
          status: data.status,
          includeStamp: data.includeStamp,
          signatureDate: data.signatureDate ? new Date(data.signatureDate) : null,
          items: {
            create: items.map((item: any) => ({
              description: item.description,
              quantity: item.quantity,
              amount: item.amount,
            })),
          },
        },
        include: {
          company: true,
          customer: true,
          items: true,
        },
      });
    });
    
    return NextResponse.json(invoice);
  } catch (error) {
    console.error('Error updating invoice:', error);
    return NextResponse.json({ error: 'Failed to update invoice' }, { status: 500 });
  }
}

// DELETE - Delete invoice
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const { id } = await params;
    const invoiceId = parseInt(id);
    
    const invoice = await prisma.invoice.findFirst({
      where: { id: invoiceId, userId },
    });

    if (!invoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    await prisma.invoice.delete({
      where: { id: invoiceId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting invoice:', error);
    return NextResponse.json({ error: 'Failed to delete invoice' }, { status: 500 });
  }
}
