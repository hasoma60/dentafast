import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format, differenceInYears } from 'date-fns';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CreditCard,
  FileText,
  AlertTriangle,
  Pill,
  Heart,
  Edit,
  Plus,
  Clock,
} from 'lucide-react';
import { Card, CardHeader, Button, Avatar, StatusBadge, Badge } from '../components/ui';
import { DentalChart } from '../components/features/DentalChart';
import { usePatientStore } from '../stores';
import { mockApi } from '../services/mockData';
import type { Appointment, Invoice, ToothCondition, Treatment } from '../types';
import { appointmentTypeLabels } from '../types';

type Tab = 'overview' | 'appointments' | 'treatments' | 'chart' | 'billing' | 'documents';

export function PatientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedPatient, isLoading, fetchPatient, clearSelectedPatient } = usePatientStore();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [toothConditions, setToothConditions] = useState<ToothCondition[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  useEffect(() => {
    if (id) {
      fetchPatient(id);
      // Fetch related data
      mockApi.getPatientAppointments(id).then(setAppointments);
      mockApi.getPatientInvoices(id).then(setInvoices);
      mockApi.getPatientToothConditions(id).then(setToothConditions);
      mockApi.getPatientTreatments(id).then(setTreatments);
    }
    return () => clearSelectedPatient();
  }, [id, fetchPatient, clearSelectedPatient]);

  if (isLoading || !selectedPatient) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dental-600"></div>
      </div>
    );
  }

  const patient = selectedPatient;
  const age = differenceInYears(new Date(), new Date(patient.dateOfBirth));

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'appointments', label: 'Appointments', count: appointments.length },
    { id: 'treatments', label: 'Treatments', count: treatments.length },
    { id: 'chart', label: 'Dental Chart' },
    { id: 'billing', label: 'Billing', count: invoices.length },
    { id: 'documents', label: 'Documents' },
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/patients')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Patients
      </button>

      {/* Patient Header */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <Avatar
            name={`${patient.firstName} ${patient.lastName}`}
            size="xl"
          />
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {patient.firstName} {patient.lastName}
                  </h1>
                  <StatusBadge status={patient.status} />
                </div>
                <p className="text-gray-500 mt-1">
                  {patient.patientNumber} • {age} years old • {patient.gender}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm">
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
                <Button size="sm" onClick={() => navigate('/appointments/new')}>
                  <Plus className="w-4 h-4" />
                  New Appointment
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-4 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                {patient.phone}
              </div>
              {patient.email && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400" />
                  {patient.email}
                </div>
              )}
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                {patient.address.city}, {patient.address.state}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4 text-gray-400" />
                DOB: {format(new Date(patient.dateOfBirth), 'MMM d, yyyy')}
              </div>
            </div>

            {/* Alerts */}
            {(patient.medicalHistory.allergies.length > 0 ||
              patient.medicalHistory.conditions.length > 0) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {patient.medicalHistory.allergies.map((allergy, i) => (
                  <Badge key={i} variant="error">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Allergy: {allergy}
                  </Badge>
                ))}
                {patient.medicalHistory.conditions.map((condition, i) => (
                  <Badge key={i} variant="warning">
                    <Heart className="w-3 h-3 mr-1" />
                    {condition}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="flex flex-row md:flex-col gap-4 md:gap-2 md:text-right">
            <div>
              <p className="text-sm text-gray-500">Balance</p>
              <p
                className={`text-xl font-bold ${
                  patient.balance > 0 ? 'text-red-600' : 'text-gray-900'
                }`}
              >
                ${patient.balance.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Last Visit</p>
              <p className="text-lg font-medium text-gray-900">
                {patient.lastVisit
                  ? format(new Date(patient.lastVisit), 'MMM d, yyyy')
                  : 'Never'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-dental-600 text-dental-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-gray-100">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Medical History */}
          <Card>
            <CardHeader title="Medical History" />
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Allergies
                </h4>
                <p className="mt-1 text-gray-900">
                  {patient.medicalHistory.allergies.length > 0
                    ? patient.medicalHistory.allergies.join(', ')
                    : 'None recorded'}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <Pill className="w-4 h-4" />
                  Current Medications
                </h4>
                <p className="mt-1 text-gray-900">
                  {patient.medicalHistory.medications.length > 0
                    ? patient.medicalHistory.medications.join(', ')
                    : 'None recorded'}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Medical Conditions
                </h4>
                <p className="mt-1 text-gray-900">
                  {patient.medicalHistory.conditions.length > 0
                    ? patient.medicalHistory.conditions.join(', ')
                    : 'None recorded'}
                </p>
              </div>
              {patient.medicalHistory.notes && (
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Notes</h4>
                  <p className="mt-1 text-gray-900">{patient.medicalHistory.notes}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Insurance */}
          <Card>
            <CardHeader title="Insurance Information" />
            {patient.insurance ? (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Provider</span>
                  <span className="font-medium">{patient.insurance.provider}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Policy Number</span>
                  <span className="font-medium">{patient.insurance.policyNumber}</span>
                </div>
                {patient.insurance.groupNumber && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Group Number</span>
                    <span className="font-medium">{patient.insurance.groupNumber}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Subscriber</span>
                  <span className="font-medium">{patient.insurance.subscriberName}</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">No insurance on file</p>
            )}
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader title="Emergency Contact" />
            <div className="space-y-2">
              <p className="font-medium text-gray-900">{patient.emergencyContact.name}</p>
              <p className="text-gray-600">{patient.emergencyContact.relationship}</p>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                {patient.emergencyContact.phone}
              </div>
            </div>
          </Card>

          {/* Recent Appointments */}
          <Card>
            <CardHeader
              title="Recent Appointments"
              action={
                <Button variant="ghost" size="sm" onClick={() => setActiveTab('appointments')}>
                  View All
                </Button>
              }
            />
            <div className="space-y-3">
              {appointments.slice(0, 3).map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {appointmentTypeLabels[apt.type]}
                    </p>
                    <p className="text-sm text-gray-500">
                      {format(new Date(apt.startTime), 'MMM d, yyyy')} at{' '}
                      {format(new Date(apt.startTime), 'h:mm a')}
                    </p>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
              {appointments.length === 0 && (
                <p className="text-gray-500 text-center py-4">No appointments yet</p>
              )}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'appointments' && (
        <Card>
          <CardHeader
            title="Appointments"
            action={
              <Button size="sm" onClick={() => navigate('/appointments/new')}>
                <Plus className="w-4 h-4" />
                Schedule Appointment
              </Button>
            }
          />
          <div className="space-y-3">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white rounded-lg">
                    <Calendar className="w-5 h-5 text-dental-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {appointmentTypeLabels[apt.type]}
                    </p>
                    <p className="text-sm text-gray-500">
                      {format(new Date(apt.startTime), 'EEEE, MMMM d, yyyy')}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <Clock className="w-3 h-3" />
                      {format(new Date(apt.startTime), 'h:mm a')} -{' '}
                      {format(new Date(apt.endTime), 'h:mm a')}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={apt.status} />
                  {apt.provider && (
                    <p className="text-sm text-gray-500 mt-1">
                      {apt.provider.title} {apt.provider.firstName} {apt.provider.lastName}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {appointments.length === 0 && (
              <p className="text-gray-500 text-center py-8">No appointments scheduled</p>
            )}
          </div>
        </Card>
      )}

      {activeTab === 'treatments' && (
        <Card>
          <CardHeader title="Treatment History" />
          <div className="space-y-3">
            {treatments.map((treatment) => (
              <div
                key={treatment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {treatment.procedure?.name || 'Unknown Procedure'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {treatment.toothNumber && `Tooth #${treatment.toothNumber}`}
                    {treatment.surface && ` • Surface: ${treatment.surface}`}
                  </p>
                  <p className="text-sm text-gray-500">
                    {format(new Date(treatment.createdAt), 'MMM d, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                  <StatusBadge status={treatment.status} />
                  <p className="text-lg font-medium text-gray-900 mt-1">
                    ${treatment.fee.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
            {treatments.length === 0 && (
              <p className="text-gray-500 text-center py-8">No treatment history</p>
            )}
          </div>
        </Card>
      )}

      {activeTab === 'chart' && (
        <Card>
          <CardHeader title="Dental Chart" subtitle="Click on a tooth to view details" />
          <DentalChart conditions={toothConditions} />
        </Card>
      )}

      {activeTab === 'billing' && (
        <Card>
          <CardHeader
            title="Invoices"
            action={
              <Button size="sm">
                <Plus className="w-4 h-4" />
                Create Invoice
              </Button>
            }
          />
          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white rounded-lg">
                    <FileText className="w-5 h-5 text-dental-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{invoice.invoiceNumber}</p>
                    <p className="text-sm text-gray-500">
                      {format(new Date(invoice.createdAt), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={invoice.status} />
                  <p className="text-lg font-medium text-gray-900 mt-1">
                    ${invoice.total.toFixed(2)}
                  </p>
                  {invoice.balance > 0 && (
                    <p className="text-sm text-red-600">
                      Balance: ${invoice.balance.toFixed(2)}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {invoices.length === 0 && (
              <p className="text-gray-500 text-center py-8">No invoices</p>
            )}
          </div>
        </Card>
      )}

      {activeTab === 'documents' && (
        <Card>
          <CardHeader
            title="Documents"
            action={
              <Button size="sm">
                <Plus className="w-4 h-4" />
                Upload Document
              </Button>
            }
          />
          <p className="text-gray-500 text-center py-8">No documents uploaded</p>
        </Card>
      )}
    </div>
  );
}
