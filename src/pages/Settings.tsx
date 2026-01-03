import { useState } from 'react';
import {
  Building,
  Users,
  Calendar,
  CreditCard,
  Bell,
  Shield,
  Database,
  Palette,
  Save,
} from 'lucide-react';
import { Card, CardHeader, Button, Input, Select } from '../components/ui';

type SettingsTab = 'clinic' | 'users' | 'schedule' | 'billing' | 'notifications' | 'security';

export function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('clinic');
  const [isSaving, setIsSaving] = useState(false);

  const tabs = [
    { id: 'clinic' as const, label: 'Clinic Info', icon: Building },
    { id: 'users' as const, label: 'Users & Roles', icon: Users },
    { id: 'schedule' as const, label: 'Schedule', icon: Calendar },
    { id: 'billing' as const, label: 'Billing', icon: CreditCard },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'security' as const, label: 'Security', icon: Shield },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your clinic settings and preferences
          </p>
        </div>
        <Button onClick={handleSave} isLoading={isSaving}>
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <Card padding="sm">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-dental-50 text-dental-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'clinic' && (
            <Card>
              <CardHeader
                title="Clinic Information"
                subtitle="Basic information about your dental clinic"
              />
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Clinic Name" defaultValue="DentaFast Dental Clinic" />
                  <Input label="Phone" defaultValue="(555) 123-4567" />
                  <Input label="Email" defaultValue="contact@dentafast.com" type="email" />
                  <Input label="Website" defaultValue="www.dentafast.com" />
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Street Address" defaultValue="123 Main Street" className="md:col-span-2" />
                    <Input label="City" defaultValue="Springfield" />
                    <Input label="State" defaultValue="IL" />
                    <Input label="ZIP Code" defaultValue="62701" />
                    <Input label="Country" defaultValue="USA" />
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Branding</h3>
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Logo</p>
                      <div className="w-24 h-24 bg-dental-100 rounded-lg flex items-center justify-center">
                        <Building className="w-10 h-10 text-dental-600" />
                      </div>
                    </div>
                    <Button variant="secondary">Upload Logo</Button>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'users' && (
            <Card>
              <CardHeader
                title="Users & Roles"
                subtitle="Manage staff accounts and permissions"
                action={<Button size="sm">Add User</Button>}
              />
              <div className="space-y-4">
                {[
                  { name: 'Dr. Michael Smith', role: 'Dentist', email: 'dr.smith@dentafast.com', status: 'active' },
                  { name: 'Dr. Sarah Johnson', role: 'Orthodontist', email: 'dr.johnson@dentafast.com', status: 'active' },
                  { name: 'Maria Garcia', role: 'Hygienist', email: 'maria.g@dentafast.com', status: 'active' },
                  { name: 'John Davis', role: 'Receptionist', email: 'john.d@dentafast.com', status: 'active' },
                ].map((user, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-dental-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-dental-700">
                          {user.name.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600">{user.role}</span>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'schedule' && (
            <Card>
              <CardHeader
                title="Schedule Settings"
                subtitle="Configure working hours and appointment settings"
              />
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Working Hours</h3>
                  <div className="space-y-3">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
                      (day) => (
                        <div key={day} className="flex items-center gap-4">
                          <div className="w-28">
                            <span className="text-sm text-gray-700">{day}</span>
                          </div>
                          <Select
                            options={[
                              { value: 'open', label: 'Open' },
                              { value: 'closed', label: 'Closed' },
                            ]}
                            defaultValue={day === 'Sunday' ? 'closed' : 'open'}
                            className="w-28"
                          />
                          <Input type="time" defaultValue="08:00" className="w-32" />
                          <span className="text-gray-400">to</span>
                          <Input type="time" defaultValue="18:00" className="w-32" />
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Appointment Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Default Appointment Duration"
                      options={[
                        { value: '15', label: '15 minutes' },
                        { value: '30', label: '30 minutes' },
                        { value: '45', label: '45 minutes' },
                        { value: '60', label: '60 minutes' },
                      ]}
                      defaultValue="30"
                    />
                    <Select
                      label="Time Slot Interval"
                      options={[
                        { value: '15', label: '15 minutes' },
                        { value: '30', label: '30 minutes' },
                      ]}
                      defaultValue="15"
                    />
                  </div>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'billing' && (
            <Card>
              <CardHeader
                title="Billing Settings"
                subtitle="Configure invoicing and payment options"
              />
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Tax Rate (%)" defaultValue="0" type="number" />
                  <Select
                    label="Default Payment Terms"
                    options={[
                      { value: '0', label: 'Due on Receipt' },
                      { value: '15', label: 'Net 15' },
                      { value: '30', label: 'Net 30' },
                    ]}
                    defaultValue="30"
                  />
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Payment Methods</h3>
                  <div className="space-y-3">
                    {['Cash', 'Credit/Debit Card', 'Check', 'Insurance'].map((method) => (
                      <label key={method} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-dental-600 rounded border-gray-300 focus:ring-dental-500"
                        />
                        <span className="text-sm text-gray-700">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardHeader
                title="Notification Settings"
                subtitle="Configure reminders and alerts"
              />
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Appointment Reminders</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-gray-700">SMS Reminders</span>
                        <p className="text-sm text-gray-500">Send SMS reminders to patients</p>
                      </div>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-dental-600 rounded border-gray-300 focus:ring-dental-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Email Reminders</span>
                        <p className="text-sm text-gray-500">Send email reminders to patients</p>
                      </div>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-dental-600 rounded border-gray-300 focus:ring-dental-500"
                      />
                    </label>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Reminder Timing</h3>
                  <Select
                    label="Send reminder before appointment"
                    options={[
                      { value: '24', label: '24 hours before' },
                      { value: '48', label: '48 hours before' },
                      { value: '72', label: '72 hours before' },
                    ]}
                    defaultValue="24"
                  />
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <CardHeader
                title="Security Settings"
                subtitle="Manage security and access controls"
              />
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Password Policy</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-dental-600 rounded border-gray-300 focus:ring-dental-500"
                      />
                      <span className="text-sm text-gray-700">Require strong passwords</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-dental-600 rounded border-gray-300 focus:ring-dental-500"
                      />
                      <span className="text-sm text-gray-700">Require password change every 90 days</span>
                    </label>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Session Settings</h3>
                  <Select
                    label="Auto-logout after inactivity"
                    options={[
                      { value: '15', label: '15 minutes' },
                      { value: '30', label: '30 minutes' },
                      { value: '60', label: '1 hour' },
                      { value: '480', label: '8 hours' },
                    ]}
                    defaultValue="30"
                  />
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Data Backup</h3>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Database className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Last backup</p>
                        <p className="text-sm text-gray-500">Today at 3:00 AM</p>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Backup Now
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
