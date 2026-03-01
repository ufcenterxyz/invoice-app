import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserId, unauthorizedResponse } from '@/lib/auth-utils';
import { prisma } from '@/lib/prisma';

// GET - List all customers for current user
export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const customers = await prisma.customer.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}

// POST - Create new customer
export async function POST(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const data = await request.json();
    const customer = await prisma.customer.create({
      data: {
        userId,
        name: data.name,
        address: data.address,
        email: data.email,
        phone: data.phone,
      },
    });
    return NextResponse.json(customer);
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json({ error: 'Failed to create customer' }, { status: 500 });
  }
}
