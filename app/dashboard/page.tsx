'use client';

import { useEffect, useState } from 'react';
import { Card, CardBody } from '@heroui/card';
import { Button } from '@heroui/button';
import { useNavigateWithState } from '@/hooks/useNavigate';
import { motion } from 'framer-motion';
import { FiFileText, FiUsers, FiEdit, FiDownload, FiPlus, FiArrowRight } from 'react-icons/fi';

export default function Home() {
  const { navigate: navigateToCreate, isNavigating: isNavigatingToCreate } = useNavigateWithState('/invoices/create');
  const { navigate: navigateToCustomers, isNavigating: isNavigatingToCustomers } = useNavigateWithState('/customers');
  const { navigate: navigateToProfile, isNavigating: isNavigatingToProfile } = useNavigateWithState('/profile');

  const [stats, setStats] = useState({
    totalInvoices: 0,
    totalCustomers: 0,
    draftInvoices: 0,
    finalizedInvoices: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [invoicesRes, customersRes] = await Promise.all([
        fetch('/api/invoices'),
        fetch('/api/customers'),
      ]);

      if (invoicesRes.ok && customersRes.ok) {
        const invoices = await invoicesRes.json();
        const customers = await customersRes.json();

        setStats({
          totalInvoices: invoices.length,
          totalCustomers: customers.length,
          draftInvoices: invoices.filter((inv: any) => inv.status === 'draft')
            .length,
          finalizedInvoices: invoices.filter(
            (inv: any) => inv.status === 'finalized'
          ).length,
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsData = [
    {
      title: 'Total Invoices',
      value: stats.totalInvoices,
      icon: FiFileText,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: FiUsers,
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
    },
    {
      title: 'Draft Invoices',
      value: stats.draftInvoices,
      icon: FiEdit,
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20',
    },
    {
      title: 'Finalized Invoices',
      value: stats.finalizedInvoices,
      icon: FiDownload,
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-violet-50 dark:bg-violet-950/20',
    },
  ];

  const quickActions = [
    {
      title: 'Create New Invoice',
      description: 'Start building a new invoice',
      icon: FiPlus,
      color: 'primary',
      onPress: navigateToCreate,
      isLoading: isNavigatingToCreate,
    },
    {
      title: 'Manage Customers',
      description: 'View and edit your clients',
      icon: FiUsers,
      color: 'secondary',
      onPress: navigateToCustomers,
      isLoading: isNavigatingToCustomers,
    },
    {
      title: 'Company Profile',
      description: 'Update your company info',
      icon: FiEdit,
      color: 'default',
      onPress: navigateToProfile,
      isLoading: isNavigatingToProfile,
    },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-6 py-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardBody className="p-6">
                <div className="space-y-3">
                  <p className="text-sm text-default-600 dark:text-default-400 font-medium">
                    {stat.title}
                  </p>
                  <p className={`text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {loading ? '-' : stat.value}
                  </p>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card
                isPressable
                onPress={action.onPress}
                className="border-none shadow-md hover:shadow-xl transition-all group"
              >
                <CardBody className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                      action.color === 'primary' ? 'from-blue-500 to-blue-600' :
                      action.color === 'secondary' ? 'from-purple-500 to-purple-600' :
                      'from-default-400 to-default-500'
                    } flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-default-600 dark:text-default-400">
                        {action.description}
                      </p>
                    </div>
                    <FiArrowRight className="w-5 h-5 text-default-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Getting Started */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Card className="border-none shadow-md bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/20 dark:to-indigo-950/20">
          <CardBody className="p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>Getting Started</span>
              <span className="text-lg">🚀</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Set up your company profile</h3>
                    <p className="text-sm text-default-600 dark:text-default-400">
                      Add your company information, bank details, logo and stamp.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Add customers</h3>
                    <p className="text-sm text-default-600 dark:text-default-400">
                      Create your client database with their contact information.
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Create invoices</h3>
                    <p className="text-sm text-default-600 dark:text-default-400">
                      Use the invoice builder to create professional invoices.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Export to PDF</h3>
                    <p className="text-sm text-default-600 dark:text-default-400">
                      Download beautiful PDFs with your company branding.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>
    </div>
  );
}
