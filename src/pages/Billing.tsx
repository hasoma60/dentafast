import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  Plus,
  Search,
  Filter,
  DollarSign,
  FileText,
  Clock,
  AlertCircle,
  CheckCircle,
  ChevronRight,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  StatCard,
  Button,
  Input,
  Avatar,
  StatusBadge,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Select,
} from '../components/ui';
import { invoices as mockInvoices, payments as mockPayments } from '../services/mockData';
import type { Invoice } from '../types';

export function Billing() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setInvoices(mockInvoices);
      setIsLoading(false);
    }, 300);
  }, []);

  // Filter invoices
  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      !searchQuery ||
      invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.patient?.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.patient?.lastName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = !statusFilter || invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalOutstanding = invoices
    .filter((inv) => ['pending', 'partial', 'overdue'].includes(inv.status))
    .reduce((sum, inv) => sum + inv.balance, 0);

  const totalCollected = invoices.reduce((sum, inv) => sum + inv.amountPaid, 0);

  const pendingCount = invoices.filter((inv) => inv.status === 'pending').length;
  const overdueCount = invoices.filter((inv) => inv.status === 'overdue').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage invoices, payments, and financial records
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <DollarSign className="w-4 h-4" />
            Record Payment
          </Button>
          <Button>
            <Plus className="w-4 h-4" />
            New Invoice
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Outstanding"
          value={`$${totalOutstanding.toLocaleString()}`}
          icon={<AlertCircle className="w-6 h-6" />}
        />
        <StatCard
          title="Collected (All Time)"
          value={`$${totalCollected.toLocaleString()}`}
          icon={<CheckCircle className="w-6 h-6" />}
        />
        <StatCard
          title="Pending Invoices"
          value={pendingCount}
          icon={<Clock className="w-6 h-6" />}
        />
        <StatCard
          title="Overdue Invoices"
          value={overdueCount}
          changeType={overdueCount > 0 ? 'negative' : 'neutral'}
          icon={<FileText className="w-6 h-6" />}
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by invoice number or patient name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-5 h-5" />}
            />
          </div>
          <Select
            options={[
              { value: '', label: 'All Status' },
              { value: 'draft', label: 'Draft' },
              { value: 'pending', label: 'Pending' },
              { value: 'partial', label: 'Partial' },
              { value: 'paid', label: 'Paid' },
              { value: 'overdue', label: 'Overdue' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-40"
          />
          <Button variant="secondary">
            <Filter className="w-4 h-4" />
            More Filters
          </Button>
        </div>
      </Card>

      {/* Invoices Table */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dental-600"></div>
        </div>
      ) : (
        <Card padding="none">
          <Table>
            <TableHeader>
              <TableRow hover={false}>
                <TableHead>Invoice</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead align="right">Total</TableHead>
                <TableHead align="right">Balance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow
                  key={invoice.id}
                  onClick={() => {}}
                  className="cursor-pointer"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-dental-50 rounded-lg">
                        <FileText className="w-4 h-4 text-dental-600" />
                      </div>
                      <span className="font-medium text-gray-900">
                        {invoice.invoiceNumber}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {invoice.patient && (
                      <div className="flex items-center gap-2">
                        <Avatar
                          name={`${invoice.patient.firstName} ${invoice.patient.lastName}`}
                          size="sm"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            {invoice.patient.firstName} {invoice.patient.lastName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {invoice.patient.patientNumber}
                          </p>
                        </div>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">
                      {format(new Date(invoice.createdAt), 'MMM d, yyyy')}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">
                      {format(new Date(invoice.dueDate), 'MMM d, yyyy')}
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <span className="font-medium text-gray-900">
                      ${invoice.total.toFixed(2)}
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <span
                      className={`font-medium ${
                        invoice.balance > 0 ? 'text-red-600' : 'text-green-600'
                      }`}
                    >
                      ${invoice.balance.toFixed(2)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={invoice.status} />
                  </TableCell>
                  <TableCell>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredInvoices.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No invoices found</p>
            </div>
          )}
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card hover onClick={() => {}} className="cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Record Payment</h3>
              <p className="text-sm text-gray-500">Add a payment to an invoice</p>
            </div>
          </div>
        </Card>
        <Card hover onClick={() => {}} className="cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Generate Statement</h3>
              <p className="text-sm text-gray-500">Create patient statements</p>
            </div>
          </div>
        </Card>
        <Card hover onClick={() => navigate('/reports')} className="cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Aging Report</h3>
              <p className="text-sm text-gray-500">View outstanding balances</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
