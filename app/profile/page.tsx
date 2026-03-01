'use client';

import { useState, useEffect } from 'react';
import { Button } from '@heroui/button';
import { Input, Textarea } from '@heroui/input';
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from '@heroui/table';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from '@heroui/modal';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { Divider } from '@heroui/divider';
import ConfirmDialog from '@/components/confirm-dialog';
import ImageUploadCard from '@/components/image-upload-card';
import { 
  HiOutlineOfficeBuilding, 
  HiOutlineMail, 
  HiOutlinePhone, 
  HiOutlineLocationMarker,
  HiOutlineCreditCard,
  HiOutlineGlobeAlt,
} from 'react-icons/hi';

interface Company {
  id: number;
  name: string;
  address: string;
  email: string | null;
  phone: string | null;
  logo: string | null;
  stamp: string | null;
  bankAccountNumber: string | null;
  bankAccountName: string | null;
  bankName: string | null;
  swiftCode: string | null;
  bankAddress: string | null;
}

export default function ProfilePage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onClose: onConfirmClose } = useDisclosure();
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [deletingCompany, setDeletingCompany] = useState<Company | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
    logo: '',
    stamp: '',
    bankAccountNumber: '',
    bankAccountName: '',
    bankName: '',
    swiftCode: '',
    bankAddress: '',
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await fetch('/api/company');
      if (response.ok) {
        const data = await response.json();
        setCompanies(data);
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingCompany(null);
    setFormData({
      name: '',
      address: '',
      email: '',
      phone: '',
      logo: '',
      stamp: '',
      bankAccountNumber: '',
      bankAccountName: '',
      bankName: '',
      swiftCode: '',
      bankAddress: '',
    });
    onOpen();
  };

  const handleEdit = (company: Company) => {
    setEditingCompany(company);
    setFormData({
      name: company.name,
      address: company.address,
      email: company.email || '',
      phone: company.phone || '',
      logo: company.logo || '',
      stamp: company.stamp || '',
      bankAccountNumber: company.bankAccountNumber || '',
      bankAccountName: company.bankAccountName || '',
      bankName: company.bankName || '',
      swiftCode: company.swiftCode || '',
      bankAddress: company.bankAddress || '',
    });
    onOpen();
  };

  const handleDuplicate = (company: Company) => {
    setEditingCompany(null);
    setFormData({
      name: company.name,
      address: company.address,
      email: company.email || '',
      phone: company.phone || '',
      logo: company.logo || '',
      stamp: company.stamp || '',
      bankAccountNumber: company.bankAccountNumber || '',
      bankAccountName: company.bankAccountName || '',
      bankName: company.bankName || '',
      swiftCode: company.swiftCode || '',
      bankAddress: company.bankAddress || '',
    });
    onOpen();
  };

  const handleDelete = async (company: Company) => {
    setDeletingCompany(company);
    onConfirmOpen();
  };

  const confirmDelete = async () => {
    if (!deletingCompany) return;

    try {
      const response = await fetch(`/api/company/${deletingCompany.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchCompanies();
      } else {
        alert('Failed to delete company');
      }
    } catch (error) {
      console.error('Error deleting company:', error);
      alert('Failed to delete company');
    } finally {
      setDeletingCompany(null);
    }
  };

  const handleSubmit = async () => {
    setSaving(true);

    try {
      const url = editingCompany
        ? `/api/company/${editingCompany.id}`
        : '/api/company';
      const method = editingCompany ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchCompanies();
        onClose();
      } else {
        alert('Failed to save company');
      }
    } catch (error) {
      console.error('Error saving company:', error);
      alert('Failed to save company');
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'logo' | 'stamp'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', field);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setFormData((prev) => ({ ...prev, [field]: data.path }));
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to upload file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleUploadFile = async (file: File, field: 'logo' | 'stamp') => {
    setUploading(true);
    try {
      const formDataObj = new FormData();
      formDataObj.append('file', file);
      formDataObj.append('type', field);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formDataObj,
      });

      if (response.ok) {
        const data = await response.json();
        setFormData((prev) => ({ ...prev, [field]: data.path }));
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to upload file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveFile = (field: 'logo' | 'stamp') => {
    setFormData((prev) => ({ ...prev, [field]: '' }));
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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Companies</h1>
        <Button color="primary" onPress={handleCreate}>
          Add Company
        </Button>
      </div>

      <Table aria-label="Companies table">
        <TableHeader>
          <TableColumn>NAME</TableColumn>
          <TableColumn>EMAIL</TableColumn>
          <TableColumn>PHONE</TableColumn>
          <TableColumn>BANK</TableColumn>
          <TableColumn>ACTIONS</TableColumn>
        </TableHeader>
        <TableBody emptyContent="No companies found">
          {companies.map((company) => (
            <TableRow key={company.id}>
              <TableCell>{company.name}</TableCell>
              <TableCell>{company.email || '-'}</TableCell>
              <TableCell>{company.phone || '-'}</TableCell>
              <TableCell>{company.bankName || '-'}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="flat"
                    onPress={() => handleEdit(company)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="flat"
                    onPress={() => handleDuplicate(company)}
                  >
                    Duplicate
                  </Button>
                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    onPress={() => handleDelete(company)}
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Modal isOpen={isOpen} onClose={onClose} size="5xl" scrollBehavior="inside">
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold">
              {editingCompany ? 'Edit Company' : 'Add New Company'}
            </h2>
            <p className="text-sm text-default-500 font-normal">
              {editingCompany ? 'Update your company information' : 'Fill in the details to create a new company profile'}
            </p>
          </ModalHeader>
          <ModalBody className="gap-6">
            {/* Basic Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineOfficeBuilding className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Basic Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Company Name"
                  placeholder="Enter company name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  startContent={<HiOutlineOfficeBuilding className="w-4 h-4 text-default-400" />}
                  isRequired
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />

                <Input
                  type="email"
                  label="Email"
                  placeholder="company@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  startContent={<HiOutlineMail className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Textarea
                  label="Address"
                  placeholder="Enter company address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  startContent={<HiOutlineLocationMarker className="w-4 h-4 text-default-400" />}
                  isRequired
                  variant="bordered"
                  minRows={3}
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />

                <Input
                  label="Phone"
                  placeholder="+1234567890"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  startContent={<HiOutlinePhone className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />
              </div>
            </div>

            <Divider className="my-2" />

            {/* Brand Assets Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineGlobeAlt className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Brand Assets</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ImageUploadCard
                  label="Company Logo"
                  value={formData.logo}
                  onUpload={(file) => handleUploadFile(file, 'logo')}
                  onRemove={() => handleRemoveFile('logo')}
                  isUploading={uploading}
                  description="PNG, JPG, WEBP up to 5MB"
                />

                <ImageUploadCard
                  label="Company Stamp/Seal"
                  value={formData.stamp}
                  onUpload={(file) => handleUploadFile(file, 'stamp')}
                  onRemove={() => handleRemoveFile('stamp')}
                  isUploading={uploading}
                  description="PNG, JPG, WEBP up to 5MB"
                />
              </div>
            </div>

            <Divider className="my-2" />

            {/* Bank Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineCreditCard className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Bank Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Bank Account Number"
                  placeholder="Enter account number"
                  value={formData.bankAccountNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bankAccountNumber: e.target.value,
                    })
                  }
                  startContent={<HiOutlineCreditCard className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />

                <Input
                  label="Bank Account Name"
                  placeholder="Enter account name"
                  value={formData.bankAccountName}
                  onChange={(e) =>
                    setFormData({ ...formData, bankAccountName: e.target.value })
                  }
                  startContent={<HiOutlineCreditCard className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Bank Name"
                  placeholder="Enter bank name"
                  value={formData.bankName}
                  onChange={(e) =>
                    setFormData({ ...formData, bankName: e.target.value })
                  }
                  startContent={<HiOutlineOfficeBuilding className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />

                <Input
                  label="SWIFT Code"
                  placeholder="Enter SWIFT code"
                  value={formData.swiftCode}
                  onChange={(e) =>
                    setFormData({ ...formData, swiftCode: e.target.value })
                  }
                  startContent={<HiOutlineGlobeAlt className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Textarea
                  label="Bank Address"
                  placeholder="Enter bank address"
                  value={formData.bankAddress}
                  onChange={(e) =>
                    setFormData({ ...formData, bankAddress: e.target.value })
                  }
                  startContent={<HiOutlineLocationMarker className="w-4 h-4 text-default-400" />}
                  variant="bordered"
                  minRows={3}
                  classNames={{
                    input: "text-sm",
                    inputWrapper: "border-default-200 hover:border-default-400"
                  }}
                />
              </div>
            </div>
          </ModalBody>
          <ModalFooter className="border-t border-default-200 mt-4">
            <Button variant="flat" onPress={onClose} size="lg">
              Cancel
            </Button>
            <Button 
              color="primary" 
              onPress={handleSubmit} 
              isLoading={saving} 
              isDisabled={uploading}
              size="lg"
              className="font-semibold"
            >
              {editingCompany ? 'Update Company' : 'Create Company'}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={onConfirmClose}
        onConfirm={confirmDelete}
        title="Delete Company"
        message={`Are you sure you want to delete "${deletingCompany?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </div>
  );
}

