'use client';

import { getCurrencySymbol } from '@/lib/currencies';
import { formatDateUtcYmd } from '@/lib/date-utils';

interface Company {
  name: string;
  address: string;
  bankAccountNumber: string | null;
  bankName: string | null;
  swiftCode: string | null;
  bankAddress: string | null;
  stamp: string | null;
}

interface Customer {
  name: string;
  address: string;
  email: string | null;
}

interface InvoiceItem {
  description: string;
  quantity: number;
  amount: number;
}

interface Invoice {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  total: number;
  currency: string;
  includeStamp: boolean;
  signatureDate: string | null;
  customer: Customer;
  items: InvoiceItem[];
}

interface InvoicePreviewProps {
  invoice: Invoice;
  company: Company;
}

export default function InvoicePreview({
  invoice,
  company,
}: InvoicePreviewProps) {
  return (
    <div
      id="invoice-content"
      className="bg-white text-black p-12 max-w-4xl mx-auto"
      style={{ minHeight: '1056px' }}
    >
      {/* Header */}
      <h1 className="text-4xl font-normal mb-8">Invoice</h1>

      {/* Invoice Details and Company Info */}
      <div className="mb-8">
        <div className="mb-2">
          <span className="font-bold">INVOICE DATE: </span>
          <span>{formatDateUtcYmd(invoice.invoiceDate)}</span>
        </div>
        <div className="mb-2">
          <span className="font-bold">Name: </span>
          <span>{company.name}</span>
        </div>
        <div className="mb-4">
          <span className="font-bold">INVOICE DUE TO DATE: </span>
          <span>{formatDateUtcYmd(invoice.dueDate)}</span>
        </div>
        <div className="mb-2">
          <span className="font-bold">Address: </span>
          <span>{company.address}</span>
        </div>
      </div>

      {/* Bill To Section */}
      <div className="mb-8">
        <div className="font-bold text-lg mb-2">
          BILL TO: {invoice.customer.name}
        </div>
        {invoice.customer.address && (
          <div className="mb-1">
            <span className="font-normal">Customer Address: </span>
            <span>{invoice.customer.address}</span>
          </div>
        )}
        {invoice.customer.email && (
          <div>
            <span className="font-normal">Email: </span>
            <span>{invoice.customer.email}</span>
          </div>
        )}
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <div className="border-t-2 border-black">
          <div className="border-b-2 border-black">
            <div className="flex py-3 font-bold">
              <div className="flex-1">Description</div>
              <div className="w-24">Qty</div>
              <div className="w-32 text-right">Amount</div>
            </div>
          </div>
          {invoice.items.map((item, index) => (
            <div key={index} className="border-b border-black">
              <div className="flex py-3">
                <div className="flex-1">{item.description}</div>
                <div className="w-24">{item.quantity}</div>
                <div className="w-32 text-right">{getCurrencySymbol(invoice.currency)}{Number(item.amount).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="text-right mb-12">
        <span className="font-bold text-xl">
          Total: {getCurrencySymbol(invoice.currency)}{Number(invoice.total).toLocaleString()}
        </span>
      </div>

      {/* Receipt Information */}
      <div className="mb-8">
        <h2 className="font-bold text-xl mb-4">Receipt Information</h2>

        <div className="mb-4">
          <span className="font-bold">Company & Paypal name: </span>
          <span>{company.name}</span>
        </div>

        {company.bankAccountNumber && (
          <div className="mb-2">
            <div className="font-bold mb-2">Beneficiary Account Information:</div>
            <div className="ml-0 space-y-1">
              <div>
                <span className="font-normal">Beneficiary Name: </span>
                <span>{company.name}</span>
              </div>
              <div>
                <span className="font-normal">Beneficiary Account Number: </span>
                <span>{company.bankAccountNumber}</span>
              </div>
              <div>
                <span className="font-normal">Beneficiary Address: </span>
                <span>{company.address}</span>
              </div>
              {company.swiftCode && (
                <div>
                  <span className="font-normal">Swift Code: </span>
                  <span>{company.swiftCode}</span>
                </div>
              )}
              {company.bankName && (
                <div>
                  <span className="font-normal">Beneficiary Bank Name: </span>
                  <span>{company.bankName}</span>
                </div>
              )}
              {company.bankAddress && (
                <div>
                  <span className="font-normal">Beneficiary Bank Address: </span>
                  <span>{company.bankAddress}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Signature/Stamp Section */}
      {invoice.includeStamp && company.stamp && (
        <div className="flex justify-center mt-20">
          <div className="flex flex-col items-center">
            <div className="relative inline-block">
              <img
                src={company.stamp}
                alt="Company Seal"
                width={120}
                height={120}
                className="block"
                style={{
                  width: '120px',
                  height: '120px',
                  objectFit: 'contain'
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="text-xs mt-12">[Company Seal]</div>
                <div className="text-xs font-bold mt-1">Signature/Stamp</div>
              </div>
            </div>
            {/* Always show invoice date for stamp */}
            <div className="text-sm mt-2">
              {formatDateUtcYmd(invoice.invoiceDate)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
