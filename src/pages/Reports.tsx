import { Card, CardHeader, Button } from '../components/ui';
import {
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Download,
  BarChart3,
} from 'lucide-react';

export function Reports() {
  const reports = [
    {
      title: 'Daily Collections',
      description: 'Summary of daily payments and revenue',
      icon: DollarSign,
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Appointment Summary',
      description: 'Overview of appointments by status and type',
      icon: Calendar,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Patient Demographics',
      description: 'Analysis of patient age, gender, and location',
      icon: Users,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Revenue by Provider',
      description: 'Revenue breakdown by dentist/hygienist',
      icon: TrendingUp,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Procedures Report',
      description: 'Most common procedures and revenue',
      icon: FileText,
      color: 'bg-teal-50 text-teal-600',
    },
    {
      title: 'Aging Report',
      description: 'Outstanding balances by age',
      icon: BarChart3,
      color: 'bg-orange-50 text-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-1">
            Generate and view clinic analytics and reports
          </p>
        </div>
        <Button variant="secondary">
          <Download className="w-4 h-4" />
          Export All
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-dental-600">$28,500</p>
            <p className="text-sm text-gray-500 mt-1">This Month Revenue</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">156</p>
            <p className="text-sm text-gray-500 mt-1">Appointments This Month</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">12</p>
            <p className="text-sm text-gray-500 mt-1">New Patients</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">94%</p>
            <p className="text-sm text-gray-500 mt-1">Collection Rate</p>
          </div>
        </Card>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <Card key={report.title} hover className="cursor-pointer">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${report.color}`}>
                <report.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{report.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{report.description}</p>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="secondary">
                    View
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Custom Report */}
      <Card>
        <CardHeader
          title="Custom Report Builder"
          subtitle="Create custom reports with specific date ranges and filters"
        />
        <div className="text-center py-8">
          <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">
            Custom report builder coming soon. Select predefined reports above.
          </p>
        </div>
      </Card>
    </div>
  );
}
