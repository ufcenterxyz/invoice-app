import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserId, unauthorizedResponse } from '@/lib/auth-utils';
import { prisma } from '@/lib/prisma';
import { deleteCompanyFiles } from '@/lib/file-utils';

// GET - Get single company
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const { id } = await params;
    const company = await prisma.company.findFirst({
      where: { id: parseInt(id), userId },
    });
    
    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }
    
    return NextResponse.json(company);
  } catch (error) {
    console.error('Error fetching company:', error);
    return NextResponse.json({ error: 'Failed to fetch company' }, { status: 500 });
  }
}

// PUT - Update company
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const { id } = await params;
    const data = await request.json();
    
    const existingCompany = await prisma.company.findFirst({
      where: { id: parseInt(id), userId },
    });

    if (!existingCompany) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    if (data.logo && data.logo !== existingCompany.logo) {
      await deleteCompanyFiles(existingCompany.logo, null);
    }
    if (data.stamp && data.stamp !== existingCompany.stamp) {
      await deleteCompanyFiles(null, existingCompany.stamp);
    }

    const company = await prisma.company.update({
      where: { id: parseInt(id) },
      data: {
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
    console.error('Error updating company:', error);
    return NextResponse.json({ error: 'Failed to update company' }, { status: 500 });
  }
}

// DELETE - Delete company
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return unauthorizedResponse();

  try {
    const { id } = await params;
    
    const company = await prisma.company.findFirst({
      where: { id: parseInt(id), userId },
    });

    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    await deleteCompanyFiles(company.logo, company.stamp);

    await prisma.company.delete({
      where: { id: parseInt(id) },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting company:', error);
    return NextResponse.json({ error: 'Failed to delete company' }, { status: 500 });
  }
}
