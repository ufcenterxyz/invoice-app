'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@heroui/button';
import { Input } from '@heroui/input';
import { Select, SelectItem } from '@heroui/select';
import { Switch } from '@heroui/switch';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { Divider } from '@heroui/divider';
import { CURRENCIES, getCurrencySymbol } from '@/lib/currencies';
import { formatDateInputValue } from '@/lib/date-utils';

interface Company {
  id: number;
  name: string;
}

interface Customer {
  id: number;
  name: string;
}

interface InvoiceItem {
  description: string;
  quantity: number;
  amount: number;
}

interface InvoiceFormProps {
  invoiceId?: number;
  initialData?: {
    companyId: string;
    customerId: string;
    invoiceDate?: string;
    dueDate?: string;
    status?: string;
    currency?: string;
    includeStamp?: boolean;
    signatureDate?: string;
    items?: InvoiceItem[];
  };
  onClose?: () => void;
  isDialog?: boolean;
}

export default function InvoiceForm({ invoiceId, initialData, onClose, isDialog = false }: InvoiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(!!invoiceId);
  const [saving, setSaving] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [formData, setFormData] = useState({
    companyId: initialData?.companyId || '',
    customerId: initialData?.customerId || '',
    invoiceDate: formatDateInputValue(initialData?.invoiceDate ?? new Date()),
    dueDate: formatDateInputValue(
      initialData?.dueDate ?? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    ),
    status: initialData?.status || 'draft',
    currency: initialData?.currency || 'CNY',
    includeStamp: initialData?.includeStamp || false,
    signatureDate: formatDateInputValue(initialData?.signatureDate ?? new Date()),
  });
  const [items, setItems] = useState<InvoiceItem[]>(
    initialData?.items || [{ description: '', quantity: 1, amount: 0 }]
  );

  useEffect(() => {
    fetchCompanies();
    fetchCustomers();
    if (invoiceId) {
      fetchInvoice();
    }
  }, [invoiceId]);

  const fetchCompanies = async () => {
    try {
      const response = await fetch('/api/company');
      if (response.ok) {
        const data = await response.json();
        setCompanies(data);
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/customers');
      if (response.ok) {
        const data = await response.json();
        setCustomers(data);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  const fetchInvoice = async () => {
    try {
      const response = await fetch(`/api/invoices/${invoiceId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          companyId: String(data.companyId),
          customerId: String(data.customerId),
          invoiceDate: formatDateInputValue(data.invoiceDate),
          dueDate: formatDateInputValue(data.dueDate),
          status: data.status,
          currency: data.currency || 'CNY',
          includeStamp: data.includeStamp,
          signatureDate: formatDateInputValue(data.signatureDate ?? new Date()),
        });
        setItems(
          data.items.map((item: any) => ({
            description: item.description,
            quantity: item.quantity,
            amount: Number(item.amount),
          }))
        );
      }
    } catch (error) {
      console.error('Error fetching invoice:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, amount: 0 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const calculateTotal = () => {
    const totalCents = items.reduce((sum, item) => {
      const quantity = Number(item.quantity) || 0;
      const amountCents = Math.round(Number(item.amount) * 100);
      return sum + amountCents * quantity;
    }, 0);
    return totalCents / 100;
  };

  const handleCancel = () => {
    if (isDialog && onClose) {
      onClose();
    } else {
      setCancelling(true);
      setTimeout(() => {
        router.back();
      }, 100);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.companyId) {
      alert('Please select a company');
      return;
    }

    if (!formData.customerId) {
      alert('Please select a customer');
      return;
    }

    if (items.length === 0 || items.some((item) => !item.description)) {
      alert('Please add at least one item with a description');
      return;
    }

    setSaving(true);

    try {
      const total = calculateTotal();
      const payload = {
        ...formData,
        companyId: parseInt(formData.companyId),
        customerId: parseInt(formData.customerId),
        subtotal: total,
        total: total,
        items: items,
      };

      const url = invoiceId ? `/api/invoices/${invoiceId}` : '/api/invoices';
      const method = invoiceId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        if (isDialog && onClose) {
          onClose();
          // Refresh the page to show the new invoice
          window.location.reload();
        } else {
          setTimeout(() => {
            router.push('/invoices');
          }, 100);
        }
      } else {
        alert('Failed to save invoice');
      }
    } catch (error) {
      console.error('Error saving invoice:', error);
      alert('Failed to save invoice');
    } finally {
      setSaving(false);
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
    <form onSubmit={handleSubmit}>
      <Card className="mb-6">
        <CardHeader>
          <h2 className="text-xl font-semibold">Invoice Details</h2>
        </CardHeader>
        <Divider />
        <CardBody className="space-y-4">
          <Select
            label="Company"
            placeholder="Select a company"
            selectedKeys={formData.companyId ? [formData.companyId] : []}
            onChange={(e) =>
              setFormData({ ...formData, companyId: e.target.value })
            }
            required
          >
            {companies.map((company) => (
              <SelectItem key={String(company.id)}>
                {company.name}
              </SelectItem>
            ))}
          </Select>

          <Select
            label="Customer"
            placeholder="Select a customer"
            selectedKeys={formData.customerId ? [formData.customerId] : []}
            onChange={(e) =>
              setFormData({ ...formData, customerId: e.target.value })
            }
            required
          >
            {customers.map((customer) => (
              <SelectItem key={String(customer.id)}>
                {customer.name}
              </SelectItem>
            ))}
          </Select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="date"
              label="Invoice Date"
              value={formData.invoiceDate}
              onChange={(e) =>
                setFormData({ ...formData, invoiceDate: e.target.value })
              }
              required
            />

            <Input
              type="date"
              label="Due Date"
              value={formData.dueDate}
              onChange={(e) =>
                setFormData({ ...formData, dueDate: e.target.value })
              }
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Status"
              selectedKeys={[formData.status]}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <SelectItem key="draft">
                Draft
              </SelectItem>
              <SelectItem key="finalized">
                Finalized
              </SelectItem>
              <SelectItem key="paid">
                Paid
              </SelectItem>
              <SelectItem key="cancelled">
                Cancelled
              </SelectItem>
            </Select>

            <Select
              label="Currency"
              selectedKeys={formData.currency ? [formData.currency] : []}
              onSelectionChange={(keys) => {
                const keysArray = Array.from(keys);
                if (keysArray.length > 0) {
                  setFormData({ ...formData, currency: keysArray[0] as string });
                }
              }}
            >
              {CURRENCIES.map((currency) => (
                <SelectItem
                  key={currency.code}
                  textValue={`${currency.code} (${currency.symbol}) - ${currency.name}`}
                >
                  {currency.code} ({currency.symbol}) - {currency.name}
                </SelectItem>
              ))}
            </Select>
          </div>

          <Switch
            isSelected={formData.includeStamp}
            onValueChange={(value) =>
              setFormData({ ...formData, includeStamp: value })
            }
          >
            Include Company Stamp/Signature
          </Switch>

          {formData.includeStamp && (
            <Input
              type="date"
              label="Signature Date"
              value={formData.signatureDate}
              onChange={(e) =>
                setFormData({ ...formData, signatureDate: e.target.value })
              }
            />
          )}
        </CardBody>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center w-full">
            <h2 className="text-xl font-semibold">Line Items</h2>
            <Button size="sm" color="primary" variant="flat" onPress={addItem}>
              Add Item
            </Button>
          </div>
        </CardHeader>
        <Divider />
        <CardBody className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="flex gap-2 items-start">
              <Input
                className="flex-grow"
                label="Description"
                placeholder="Item description"
                value={item.description}
                onChange={(e) =>
                  updateItem(index, 'description', e.target.value)
                }
                required
              />

              <Input
                type="number"
                label="Quantity"
                placeholder="1"
                value={String(item.quantity)}
                onChange={(e) =>
                  updateItem(index, 'quantity', parseInt(e.target.value) || 0)
                }
                className="w-24"
                min="1"
                required
              />

              <Input
                type="number"
                label="Amount"
                placeholder="0"
                value={String(item.amount)}
                onChange={(e) =>
                  updateItem(index, 'amount', parseFloat(e.target.value) || 0)
                }
                className="w-32"
                min="0"
                step="0.01"
                required
              />

              {items.length > 1 && (
                <Button
                  size="lg"
                  color="danger"
                  variant="flat"
                  onPress={() => removeItem(index)}
                  className="mt-1"
                >
                  Remove
                </Button>
              )}
            </div>
          ))}

          <Divider />

          <div className="flex justify-end">
            <div className="text-xl font-bold">
              Total: {getCurrencySymbol(formData.currency)}{calculateTotal().toLocaleString()}
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="flex justify-end gap-4">
        <Button variant="flat" onPress={handleCancel} isLoading={cancelling}>
          Cancel
        </Button>
        <Button type="submit" color="primary" isLoading={saving}>
          {invoiceId ? 'Update Invoice' : 'Create Invoice'}
        </Button>
      </div>
    </form>
  );
}
