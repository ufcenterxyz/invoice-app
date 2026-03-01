'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@heroui/button';
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from '@heroui/table';
import { Chip } from '@heroui/chip';
import { Spinner } from '@heroui/spinner';
import { Modal, ModalContent, ModalHeader, ModalBody, useDisclosure } from '@heroui/modal';
import { useNavigateWithState } from '@/hooks/useNavigate';
import ConfirmDialog from '@/components/confirm-dialog';
import InvoiceForm from '@/components/invoice-form';
import { getCurrencySymbol } from '@/lib/currencies';
import { generateInvoicePDF } from '@/lib/pdf-generator';
import { formatDateInputValue, formatDateUtcYmd } from '@/lib/date-utils';

interface Invoice {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  total: number;
  status: string;
  currency: string;
  customer: {
    name: string;
  };
}

export default function InvoicesPage() {
  const router = useRouter();
  const { navigate: navigateToCreate, isNavigating: isNavigatingToCreate } = useNavigateWithState('/invoices/create');
  const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onClose: onConfirmClose } = useDisclosure();
  const { isOpen: isCopyOpen, onOpen: onCopyOpen, onClose: onCopyClose } = useDisclosure();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [navigatingToId, setNavigatingToId] = useState<number | null>(null);
  const [navigatingAction, setNavigatingAction] = useState<'edit' | 'preview' | null>(null);
  const [deletingInvoice, setDeletingInvoice] = useState<Invoice | null>(null);
  const [copyingInvoice, setCopyingInvoice] = useState<any | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const isGlobalLoading = actionLoading || navigatingToId !== null;

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await fetch('/api/invoices');
      if (response.ok) {
        const data = await response.json();
        setInvoices(data);
      }
    } catch (error) {
      console.error('Error fetching invoices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateToEdit = (id: number) => {
    setNavigatingToId(id);
    setNavigatingAction('edit');
    setTimeout(() => {
      router.push(`/invoices/${id}`);
    }, 100);
  };

  const handleNavigateToPreview = (id: number) => {
    setNavigatingToId(id);
    setNavigatingAction('preview');
    setTimeout(() => {
      router.push(`/invoices/${id}/preview`);
    }, 100);
  };

  const handleDelete = async (invoice: Invoice) => {
    setDeletingInvoice(invoice);
    onConfirmOpen();
  };

  const confirmDelete = async () => {
    if (!deletingInvoice) return;

    try {
      const response = await fetch(`/api/invoices/${deletingInvoice.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchInvoices();
      } else {
        alert('Failed to delete invoice');
      }
    } catch (error) {
      console.error('Error deleting invoice:', error);
      alert('Failed to delete invoice');
    } finally {
      setDeletingInvoice(null);
    }
  };

  const handleDownload = async (invoiceId: number) => {
    setActionLoading(true);
    try {
      const response = await fetch(`/api/invoices/${invoiceId}`);
      if (response.ok) {
        const invoiceData = await response.json();
        const pdf = await generateInvoicePDF(invoiceData);
        if (pdf) {
          pdf.save(`${invoiceData.invoiceNumber}.pdf`);
        }
      }
    } catch (error) {
      console.error('Error downloading invoice:', error);
      alert('Failed to download invoice');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCopy = async (invoiceId: number) => {
    setActionLoading(true);
    try {
      const response = await fetch(`/api/invoices/${invoiceId}`);
      if (response.ok) {
        const invoiceData = await response.json();
        const copyData = {
          companyId: String(invoiceData.companyId),
          customerId: String(invoiceData.customerId),
          invoiceDate: formatDateInputValue(invoiceData.invoiceDate),
          dueDate: formatDateInputValue(invoiceData.dueDate),
          status: 'draft',
          currency: invoiceData.currency || 'CNY',
          includeStamp: invoiceData.includeStamp,
          signatureDate: formatDateInputValue(invoiceData.signatureDate ?? new Date()),
          items: invoiceData.items.map((item: any) => ({
            description: item.description,
            quantity: item.quantity,
            amount: Number(item.amount),
          })),
        };
        setCopyingInvoice(copyData);
        onCopyOpen();
      }
    } catch (error) {
      console.error('Error copying invoice:', error);
      alert('Failed to copy invoice');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'default';
      case 'finalized':
        return 'primary';
      case 'paid':
        return 'success';
      case 'cancelled':
        return 'danger';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-7xl px-6 py-8">
      {isGlobalLoading && (
        <div className="fixed inset-0 bg-background/50 flex justify-center items-center z-50">
          <Spinner size="lg" />
        </div>
      )}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Invoices</h1>
        <Button 
          color="primary" 
          onPress={navigateToCreate}
          isDisabled={isGlobalLoading}
        >
          Create Invoice
        </Button>
      </div>

      <Table aria-label="Invoices table">
        <TableHeader>
          <TableColumn>INVOICE #</TableColumn>
          <TableColumn>CUSTOMER</TableColumn>
          <TableColumn>DATE</TableColumn>
          <TableColumn>DUE DATE</TableColumn>
          <TableColumn>TOTAL</TableColumn>
          <TableColumn>STATUS</TableColumn>
          <TableColumn>ACTIONS</TableColumn>
        </TableHeader>
        <TableBody emptyContent="No invoices found">
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell>{invoice.invoiceNumber}</TableCell>
              <TableCell>{invoice.customer.name}</TableCell>
              <TableCell>
                {formatDateUtcYmd(invoice.invoiceDate)}
              </TableCell>
              <TableCell>
                {formatDateUtcYmd(invoice.dueDate)}
              </TableCell>
              <TableCell>{getCurrencySymbol(invoice.currency)}{Number(invoice.total).toLocaleString()}</TableCell>
              <TableCell>
                <Chip color={getStatusColor(invoice.status)} size="sm">
                  {invoice.status}
                </Chip>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="flat"
                    onPress={() => handleNavigateToEdit(invoice.id)}
                    isDisabled={isGlobalLoading}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="flat"
                    color="secondary"
                    onPress={() => handleNavigateToPreview(invoice.id)}
                    isDisabled={isGlobalLoading}
                  >
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    variant="flat"
                    color="success"
                    onPress={() => handleDownload(invoice.id)}
                    isDisabled={isGlobalLoading}
                  >
                    Download
                  </Button>
                  <Button
                    size="sm"
                    variant="flat"
                    color="primary"
                    onPress={() => handleCopy(invoice.id)}
                    isDisabled={isGlobalLoading}
                  >
                    Copy
                  </Button>
                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    onPress={() => handleDelete(invoice)}
                    isDisabled={isGlobalLoading}
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={onConfirmClose}
        onConfirm={confirmDelete}
        title="Delete Invoice"
        message={`Are you sure you want to delete invoice "${deletingInvoice?.invoiceNumber}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
      />

      <Modal
        isOpen={isCopyOpen}
        onClose={() => {
          onCopyClose();
          setCopyingInvoice(null);
        }}
        size="5xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold">Create Invoice (Copy)</h2>
              </ModalHeader>
              <ModalBody>
                {copyingInvoice && (
                  <InvoiceForm
                    initialData={copyingInvoice}
                    onClose={() => {
                      onClose();
                      setCopyingInvoice(null);
                      fetchInvoices();
                    }}
                    isDialog={true}
                  />
                )}
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
