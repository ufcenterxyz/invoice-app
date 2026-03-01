import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserId, unauthorizedResponse } from '@/lib/auth-utils';
import { prisma } from '@/lib/prisma';

// GET - List all companies for current user
export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const companies = await prisma.company.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(companies);
  } catch (error) {
    console.error('Error fetching companies:', error);
    return NextResponse.json({ error: 'Failed to fetch companies' }, { status: 500 });
  }
}

// POST - Create new company
export async function POST(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const data = await request.json();
    const company = await prisma.company.create({
      data: {
        userId,
        name: data.name,
        address: data.address,
        email: data.email,
        phone: data.phone,
        logo: data.logo,
        stamp: data.stamp,
        bankAccountNumber: data.bankAccountNumber,
        bankAccountName: data.bankAccountName,
        bankName: data.bankName,
        swiftCode: data.swiftCode,
        bankAddress: data.bankAddress,
      },
    });
    return NextResponse.json(company);
  } catch (error) {
    console.error('Error creating company:', error);
    return NextResponse.json({ error: 'Failed to create company' }, { status: 500 });
  }
}
