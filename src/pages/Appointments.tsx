import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, addDays, startOfWeek, isSameDay, parseISO } from 'date-fns';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  User,
  Filter,
} from 'lucide-react';
import { Card, Button, Avatar, StatusBadge, Badge, Select } from '../components/ui';
import { useAppointmentStore } from '../stores';
import { appointmentTypeLabels, appointmentTypeColors } from '../types';
import type { Appointment } from '../types';

type ViewMode = 'day' | 'week';

export function Appointments() {
  const navigate = useNavigate();
  const {
    appointments,
    providers,
    selectedDate,
    selectedProvider,
    isLoading,
    fetchAppointments,
    fetchProviders,
    setSelectedDate,
    setSelectedProvider,
    updateAppointmentStatus,
  } = useAppointmentStore();

  const [viewMode, setViewMode] = useState<ViewMode>('day');

  useEffect(() => {
    fetchAppointments();
    fetchProviders();
  }, [fetchAppointments, fetchProviders]);

  const navigateDate = (direction: 'prev' | 'next') => {
    const days = viewMode === 'week' ? 7 : 1;
    const newDate = addDays(selectedDate, direction === 'next' ? days : -days);
    setSelectedDate(newDate);
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  // Filter appointments by selected provider
  const filteredAppointments = selectedProvider
    ? appointments.filter((apt) => apt.providerId === selectedProvider)
    : appointments;

  // Get appointments for a specific day
  const getAppointmentsForDay = (date: Date): Appointment[] => {
    return filteredAppointments.filter((apt) =>
      isSameDay(parseISO(apt.startTime), date)
    );
  };

  // Generate time slots for day view (8 AM to 6 PM)
  const timeSlots = Array.from({ length: 20 }, (_, i) => {
    const hour = Math.floor(i / 2) + 8;
    const minutes = i % 2 === 0 ? '00' : '30';
    return `${hour.toString().padStart(2, '0')}:${minutes}`;
  });

  // Generate week days
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 }); // Monday
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handleStatusChange = (appointmentId: string, newStatus: Appointment['status']) => {
    updateAppointmentStatus(appointmentId, newStatus);
  };

  const AppointmentCard = ({ appointment }: { appointment: Appointment }) => (
    <div
      className={`p-3 rounded-lg border-l-4 cursor-pointer hover:shadow-md transition-shadow ${
        appointmentTypeColors[appointment.type]
      }`}
      style={{ borderLeftColor: appointment.provider?.color || '#0d9488' }}
      onClick={() => navigate(`/patients/${appointment.patientId}`)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-gray-900 truncate">
            {appointment.patient?.firstName} {appointment.patient?.lastName}
          </p>
          <p className="text-xs text-gray-600 mt-0.5">
            {appointmentTypeLabels[appointment.type]}
          </p>
          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            {format(parseISO(appointment.startTime), 'h:mm a')} -{' '}
            {format(parseISO(appointment.endTime), 'h:mm a')}
          </div>
          {appointment.provider && (
            <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
              <User className="w-3 h-3" />
              {appointment.provider.title} {appointment.provider.lastName}
            </div>
          )}
        </div>
        <StatusBadge status={appointment.status} />
      </div>
      {appointment.status === 'scheduled' && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusChange(appointment.id, 'confirmed');
            }}
            className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
          >
            Confirm
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusChange(appointment.id, 'checked_in');
            }}
            className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            Check In
          </button>
        </div>
      )}
      {appointment.status === 'confirmed' && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusChange(appointment.id, 'checked_in');
            }}
            className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            Check In
          </button>
        </div>
      )}
      {appointment.status === 'checked_in' && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusChange(appointment.id, 'in_progress');
            }}
            className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200"
          >
            Start
          </button>
        </div>
      )}
      {appointment.status === 'in_progress' && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusChange(appointment.id, 'completed');
            }}
            className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
          >
            Complete
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage and schedule patient appointments
          </p>
        </div>
        <Button onClick={() => navigate('/appointments/new')}>
          <Plus className="w-4 h-4" />
          New Appointment
        </Button>
      </div>

      {/* Filters and Navigation */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Date Navigation */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateDate('prev')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateDate('next')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {viewMode === 'day'
                  ? format(selectedDate, 'EEEE, MMMM d, yyyy')
                  : `Week of ${format(weekStart, 'MMM d')} - ${format(addDays(weekStart, 6), 'MMM d, yyyy')}`}
              </h2>
            </div>
            <Button variant="secondary" size="sm" onClick={goToToday}>
              Today
            </Button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <Select
              options={[
                { value: '', label: 'All Providers' },
                ...providers.map((p) => ({
                  value: p.id,
                  label: `${p.title} ${p.firstName} ${p.lastName}`,
                })),
              ]}
              value={selectedProvider || ''}
              onChange={(e) => setSelectedProvider(e.target.value || null)}
              className="w-48"
            />
            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setViewMode('day')}
                className={`px-3 py-2 text-sm ${
                  viewMode === 'day'
                    ? 'bg-dental-50 text-dental-700'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`px-3 py-2 text-sm border-l border-gray-300 ${
                  viewMode === 'week'
                    ? 'bg-dental-50 text-dental-700'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Week
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Provider Legend */}
      {providers.length > 0 && (
        <div className="flex items-center gap-4 flex-wrap">
          {providers.map((provider) => (
            <div key={provider.id} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: provider.color }}
              />
              <span className="text-sm text-gray-600">
                {provider.title} {provider.lastName}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Loading */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dental-600"></div>
        </div>
      ) : viewMode === 'day' ? (
        /* Day View */
        <Card padding="none">
          <div className="divide-y divide-gray-100">
            {timeSlots.map((time) => {
              const [hour, minutes] = time.split(':');
              const slotDate = new Date(selectedDate);
              slotDate.setHours(parseInt(hour), parseInt(minutes), 0, 0);

              const slotAppointments = getAppointmentsForDay(selectedDate).filter((apt) => {
                const aptTime = parseISO(apt.startTime);
                return aptTime.getHours() === parseInt(hour) && aptTime.getMinutes() === parseInt(minutes);
              });

              return (
                <div key={time} className="flex">
                  <div className="w-20 flex-shrink-0 py-4 px-4 text-sm text-gray-500 bg-gray-50 border-r border-gray-100">
                    {format(slotDate, 'h:mm a')}
                  </div>
                  <div className="flex-1 p-2 min-h-[60px]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {slotAppointments.map((apt) => (
                        <AppointmentCard key={apt.id} appointment={apt} />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ) : (
        /* Week View */
        <Card padding="none">
          <div className="grid grid-cols-8 border-b border-gray-200">
            <div className="p-4 bg-gray-50"></div>
            {weekDays.map((day) => (
              <div
                key={day.toISOString()}
                className={`p-4 text-center border-l border-gray-200 ${
                  isSameDay(day, new Date()) ? 'bg-dental-50' : 'bg-gray-50'
                }`}
              >
                <p className="text-xs text-gray-500">{format(day, 'EEE')}</p>
                <p
                  className={`text-lg font-semibold ${
                    isSameDay(day, new Date()) ? 'text-dental-700' : 'text-gray-900'
                  }`}
                >
                  {format(day, 'd')}
                </p>
              </div>
            ))}
          </div>
          <div className="divide-y divide-gray-100">
            {timeSlots.filter((_, i) => i % 2 === 0).map((time) => {
              const [hour] = time.split(':');

              return (
                <div key={time} className="grid grid-cols-8">
                  <div className="py-4 px-2 text-xs text-gray-500 bg-gray-50 border-r border-gray-100 text-center">
                    {parseInt(hour) > 12 ? `${parseInt(hour) - 12} PM` : `${hour} AM`}
                  </div>
                  {weekDays.map((day) => {
                    const dayAppointments = getAppointmentsForDay(day).filter((apt) => {
                      const aptHour = parseISO(apt.startTime).getHours();
                      return aptHour === parseInt(hour);
                    });

                    return (
                      <div
                        key={day.toISOString()}
                        className="p-1 border-l border-gray-100 min-h-[80px]"
                      >
                        {dayAppointments.map((apt) => (
                          <div
                            key={apt.id}
                            className="mb-1 p-1 rounded text-xs cursor-pointer hover:opacity-80"
                            style={{
                              backgroundColor: `${apt.provider?.color}20`,
                              borderLeft: `3px solid ${apt.provider?.color}`,
                            }}
                            onClick={() => navigate(`/patients/${apt.patientId}`)}
                          >
                            <p className="font-medium truncate">
                              {apt.patient?.lastName}
                            </p>
                            <p className="text-gray-500 truncate">
                              {format(parseISO(apt.startTime), 'h:mm a')}
                            </p>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <p className="text-2xl font-bold text-dental-600">
            {getAppointmentsForDay(selectedDate).length}
          </p>
          <p className="text-sm text-gray-500">Today's Appointments</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold text-green-600">
            {getAppointmentsForDay(selectedDate).filter((a) => a.status === 'confirmed').length}
          </p>
          <p className="text-sm text-gray-500">Confirmed</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {getAppointmentsForDay(selectedDate).filter((a) => a.status === 'checked_in').length}
          </p>
          <p className="text-sm text-gray-500">Checked In</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold text-gray-600">
            {getAppointmentsForDay(selectedDate).filter((a) => a.status === 'completed').length}
          </p>
          <p className="text-sm text-gray-500">Completed</p>
        </Card>
      </div>
    </div>
  );
}
