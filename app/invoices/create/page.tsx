'use client';

import InvoiceForm from '@/components/invoice-form';

export default function CreateInvoicePage() {
  return (
    <div className="py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Create New Invoice</h1>
      <InvoiceForm />
    </div>
  );
}

