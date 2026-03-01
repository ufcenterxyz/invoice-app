'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@heroui/button';
import { generateInvoicePDF } from '@/lib/pdf-generator';
import { getCurrencySymbol } from '@/lib/currencies';

interface Invoice {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  total: number;
  currency: string;
  includeStamp: boolean;
  signatureDate: string | null;
  company: {
    name: string;
    address: string;
    bankAccountNumber: string | null;
    bankName: string | null;
    swiftCode: string | null;
    bankAddress: string | null;
    stamp: string | null;
  };
  customer: {
    name: string;
    address: string;
    email: string | null;
  };
  items: Array<{
    description: string;
    quantity: number;
    amount: number;
  }>;
}

export default function InvoicePreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  useEffect(() => {
    if (invoice) {
      generatePDFPreview();
    }
  }, [invoice]);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const fetchData = async () => {
    try {
      const response = await fetch(`/api/invoices/${id}`);

      if (response.ok) {
        const invoiceData = await response.json();
        setInvoice(invoiceData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to load invoice data');
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateBack = () => {
    setNavigating(true);
    setTimeout(() => {
      router.back();
    }, 100);
  };

  const handleNavigateToInvoices = () => {
    setNavigating(true);
    setTimeout(() => {
      router.push('/invoices');
    }, 100);
  };


  const generatePDFPreview = async () => {
    if (!invoice) return;
    const pdf = await generateInvoicePDF(invoice);
    if (pdf) {
      const blob = pdf.output('blob');
      const url = URL.createObjectURL(blob);
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
      setPdfUrl(url);
    }
  };

  const exportToPDF = async () => {
    setExporting(true);

    try {
      if (invoice) {
        const pdf = await generateInvoicePDF(invoice);
        if (pdf) {
          pdf.save(`${invoice.invoiceNumber}.pdf`);
        }
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p>Loading...</p>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="flex flex-col justify-center items-center h-64 gap-4">
        <p>Invoice data not found</p>
        <Button 
          onPress={handleNavigateToInvoices}
          isLoading={navigating}
        >
          Back to Invoices
        </Button>
      </div>
    );
  }

  return (
    <div className="py-8 px-6">
      <div className="flex justify-between items-center mb-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold">Invoice Preview</h1>
        <div className="flex gap-4">
          <Button 
            variant="flat" 
            onPress={handleNavigateBack}
            isLoading={navigating}
          >
            Back
          </Button>
          <Button
            color="primary"
            onPress={exportToPDF}
            isLoading={exporting}
          >
            Download PDF
          </Button>
        </div>
      </div>

      {pdfUrl ? (
        <div className="w-full max-w-7xl mx-auto">
          <iframe
            src={`${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1`}
            className="w-full border border-default-200 rounded-lg"
            style={{ height: 'calc(100vh - 200px)', minHeight: '800px' }}
            title="Invoice PDF Preview"
          />
        </div>
      ) : (
        <div className="flex justify-center items-center h-96">
          <p>Generating PDF preview...</p>
        </div>
      )}
    </div>
  );
}

