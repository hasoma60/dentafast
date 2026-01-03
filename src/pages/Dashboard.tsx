import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  Calendar,
  Users,
  DollarSign,
  Clock,
  TrendingUp,
  UserPlus,
  CreditCard,
  Activity,
} from 'lucide-react';
import { Card, CardHeader, StatCard, Button, Avatar, StatusBadge } from '../components/ui';
import { useDashboardStore } from '../stores';
import { appointmentTypeLabels } from '../types';

export function Dashboard() {
  const navigate = useNavigate();
  const { stats, isLoading, fetchDashboardStats } = useDashboardStore();

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  if (isLoading && !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dental-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => navigate('/patients/new')}>
            <UserPlus className="w-4 h-4" />
            New Patient
          </Button>
          <Button onClick={() => navigate('/appointments/new')}>
            <Calendar className="w-4 h-4" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Appointments"
          value={stats?.todayAppointments || 0}
          change="+2 from average"
          changeType="positive"
          icon={<Calendar className="w-6 h-6" />}
        />
        <StatCard
          title="Checked In"
          value={stats?.checkedInPatients || 0}
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Pending Payments"
          value={`$${(stats?.pendingPayments || 0).toLocaleString()}`}
          icon={<CreditCard className="w-6 h-6" />}
        />
        <StatCard
          title="Today's Revenue"
          value={`$${(stats?.todayRevenue || 0).toLocaleString()}`}
          change="+12% from yesterday"
          changeType="positive"
          icon={<DollarSign className="w-6 h-6" />}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Weekly Appointments</p>
            <p className="text-xl font-bold text-gray-900">{stats?.weeklyAppointments || 0}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-lg">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Monthly Revenue</p>
            <p className="text-xl font-bold text-gray-900">
              ${(stats?.monthlyRevenue || 0).toLocaleString()}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-lg">
            <UserPlus className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">New Patients (Month)</p>
            <p className="text-xl font-bold text-gray-900">{stats?.newPatientsThisMonth || 0}</p>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card padding="none">
          <div className="p-6 border-b border-gray-100">
            <CardHeader
              title="Upcoming Appointments"
              subtitle="Today's schedule"
              action={
                <Button variant="ghost" size="sm" onClick={() => navigate('/appointments')}>
                  View All
                </Button>
              }
              className="!mb-0"
            />
          </div>
          <div className="divide-y divide-gray-100">
            {stats?.upcomingAppointments && stats.upcomingAppointments.length > 0 ? (
              stats.upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => navigate(`/patients/${appointment.patientId}`)}
                >
                  <div className="flex-shrink-0">
                    <Avatar
                      name={`${appointment.patient?.firstName} ${appointment.patient?.lastName}`}
                      size="md"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {appointment.patient?.firstName} {appointment.patient?.lastName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {appointmentTypeLabels[appointment.type]} • {appointment.provider?.firstName} {appointment.provider?.lastName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {format(new Date(appointment.startTime), 'h:mm a')}
                    </p>
                    <StatusBadge status={appointment.status} />
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No appointments scheduled for today</p>
              </div>
            )}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card padding="none">
          <div className="p-6 border-b border-gray-100">
            <CardHeader
              title="Recent Activity"
              subtitle="Latest updates"
              action={
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              }
              className="!mb-0"
            />
          </div>
          <div className="divide-y divide-gray-100">
            {stats?.recentActivity && stats.recentActivity.length > 0 ? (
              stats.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4">
                  <div
                    className={`p-2 rounded-lg ${
                      activity.type === 'payment'
                        ? 'bg-green-50'
                        : activity.type === 'appointment'
                        ? 'bg-blue-50'
                        : activity.type === 'patient'
                        ? 'bg-purple-50'
                        : 'bg-gray-50'
                    }`}
                  >
                    {activity.type === 'payment' ? (
                      <DollarSign className="w-4 h-4 text-green-600" />
                    ) : activity.type === 'appointment' ? (
                      <Calendar className="w-4 h-4 text-blue-600" />
                    ) : activity.type === 'patient' ? (
                      <UserPlus className="w-4 h-4 text-purple-600" />
                    ) : (
                      <Activity className="w-4 h-4 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(activity.timestamp), 'MMM d, h:mm a')}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                <Activity className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No recent activity</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader title="Quick Actions" subtitle="Common tasks at your fingertips" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => navigate('/patients/new')}
            className="flex flex-col items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-dental-300 hover:bg-dental-50 transition-colors"
          >
            <div className="p-3 bg-dental-100 rounded-lg">
              <UserPlus className="w-6 h-6 text-dental-600" />
            </div>
            <span className="text-sm font-medium text-gray-700">New Patient</span>
          </button>
          <button
            onClick={() => navigate('/appointments/new')}
            className="flex flex-col items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-dental-300 hover:bg-dental-50 transition-colors"
          >
            <div className="p-3 bg-dental-100 rounded-lg">
              <Calendar className="w-6 h-6 text-dental-600" />
            </div>
            <span className="text-sm font-medium text-gray-700">New Appointment</span>
          </button>
          <button
            onClick={() => navigate('/billing')}
            className="flex flex-col items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-dental-300 hover:bg-dental-50 transition-colors"
          >
            <div className="p-3 bg-dental-100 rounded-lg">
              <CreditCard className="w-6 h-6 text-dental-600" />
            </div>
            <span className="text-sm font-medium text-gray-700">Record Payment</span>
          </button>
          <button
            onClick={() => navigate('/patients')}
            className="flex flex-col items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-dental-300 hover:bg-dental-50 transition-colors"
          >
            <div className="p-3 bg-dental-100 rounded-lg">
              <Users className="w-6 h-6 text-dental-600" />
            </div>
            <span className="text-sm font-medium text-gray-700">Find Patient</span>
          </button>
        </div>
      </Card>
    </div>
  );
}
