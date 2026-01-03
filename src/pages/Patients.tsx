import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, differenceInYears } from 'date-fns';
import {
  Search,
  Plus,
  Phone,
  Mail,
  AlertCircle,
  ChevronRight,
  Filter,
} from 'lucide-react';
import {
  Card,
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
  EmptyState,
} from '../components/ui';
import { usePatientStore } from '../stores';

export function Patients() {
  const navigate = useNavigate();
  const { patients, isLoading, searchQuery, fetchPatients, searchPatients, setSearchQuery } =
    usePatientStore();
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchPatients(query);
  };

  const calculateAge = (dateOfBirth: string) => {
    return differenceInYears(new Date(), new Date(dateOfBirth));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your patient records and information
          </p>
        </div>
        <Button onClick={() => navigate('/patients/new')}>
          <Plus className="w-4 h-4" />
          Add Patient
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by name, phone, or patient ID..."
              value={searchQuery}
              onChange={handleSearch}
              leftIcon={<Search className="w-5 h-5" />}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="secondary">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-2 text-sm ${
                  viewMode === 'table'
                    ? 'bg-dental-50 text-dental-700'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`px-3 py-2 text-sm border-l border-gray-300 ${
                  viewMode === 'cards'
                    ? 'bg-dental-50 text-dental-700'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Cards
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dental-600"></div>
        </div>
      ) : patients.length === 0 ? (
        <Card>
          <EmptyState
            title="No patients found"
            description={
              searchQuery
                ? 'Try adjusting your search terms'
                : 'Get started by adding your first patient'
            }
            action={
              !searchQuery && (
                <Button onClick={() => navigate('/patients/new')}>
                  <Plus className="w-4 h-4" />
                  Add Patient
                </Button>
              )
            }
          />
        </Card>
      ) : viewMode === 'table' ? (
        /* Table View */
        <Card padding="none">
          <Table>
            <TableHeader>
              <TableRow hover={false}>
                <TableHead>Patient</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Age / DOB</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient) => (
                <TableRow
                  key={patient.id}
                  onClick={() => navigate(`/patients/${patient.id}`)}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={`${patient.firstName} ${patient.lastName}`}
                        size="md"
                      />
                      <div>
                        <p className="font-medium text-gray-900">
                          {patient.firstName} {patient.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{patient.patientNumber}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Phone className="w-3 h-3" />
                        <span className="text-sm">{patient.phone}</span>
                      </div>
                      {patient.email && (
                        <div className="flex items-center gap-1 text-gray-500">
                          <Mail className="w-3 h-3" />
                          <span className="text-xs truncate max-w-[150px]">
                            {patient.email}
                          </span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-gray-900">
                        {calculateAge(patient.dateOfBirth)} years
                      </p>
                      <p className="text-xs text-gray-500">
                        {format(new Date(patient.dateOfBirth), 'MMM d, yyyy')}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {patient.lastVisit ? (
                      <span className="text-gray-600">
                        {format(new Date(patient.lastVisit), 'MMM d, yyyy')}
                      </span>
                    ) : (
                      <span className="text-gray-400">Never</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`font-medium ${
                        patient.balance > 0 ? 'text-red-600' : 'text-gray-600'
                      }`}
                    >
                      ${patient.balance.toFixed(2)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={patient.status} />
                  </TableCell>
                  <TableCell>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        /* Cards View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patients.map((patient) => (
            <Card
              key={patient.id}
              hover
              onClick={() => navigate(`/patients/${patient.id}`)}
              className="cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <Avatar
                  name={`${patient.firstName} ${patient.lastName}`}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 truncate">
                      {patient.firstName} {patient.lastName}
                    </h3>
                    <StatusBadge status={patient.status} />
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {patient.patientNumber}
                  </p>

                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4 text-gray-400" />
                      {patient.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-gray-400">Age:</span>
                      {calculateAge(patient.dateOfBirth)} years
                    </div>
                  </div>

                  {/* Alerts */}
                  {patient.medicalHistory.allergies.length > 0 && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-amber-600 bg-amber-50 px-2 py-1 rounded">
                      <AlertCircle className="w-4 h-4" />
                      <span>Allergies: {patient.medicalHistory.allergies.join(', ')}</span>
                    </div>
                  )}

                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Balance</p>
                      <p
                        className={`text-sm font-medium ${
                          patient.balance > 0 ? 'text-red-600' : 'text-gray-900'
                        }`}
                      >
                        ${patient.balance.toFixed(2)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Last Visit</p>
                      <p className="text-sm text-gray-900">
                        {patient.lastVisit
                          ? format(new Date(patient.lastVisit), 'MMM d')
                          : 'Never'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Results count */}
      {!isLoading && patients.length > 0 && (
        <p className="text-sm text-gray-500 text-center">
          Showing {patients.length} patient{patients.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
