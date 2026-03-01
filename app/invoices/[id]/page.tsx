'use client';

import { use } from 'react';
import InvoiceForm from '@/components/invoice-form';

export default function EditInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Edit Invoice</h1>
      <InvoiceForm invoiceId={parseInt(id)} />
    </div>
  );
}

