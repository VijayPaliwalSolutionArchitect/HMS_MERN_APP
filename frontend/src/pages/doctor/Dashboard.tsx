import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAppSelector } from '@/store/hooks';
import { KpiCard } from '@/components/Shared/KpiCard';
import { AppointmentRow } from '@/components/Shared/AppointmentRow';
import { AlertItem } from '@/components/Shared/AlertItem';

interface Appointment {
  _id: string; timeSlot?: string; status?: string; type?: string; reason?: string;
  patient?: { patientId?: string; userId?: { firstName?: string; lastName?: string } };
  doctor?: { specialization?: string };
}
interface LabOrder {
  _id: string; orderId?: string; testName?: string;
  priority?: string; status?: string; createdAt?: string;
  patient?: { userId?: { firstName?: string; lastName?: string } };
}
interface Prescription { _id: string; status?: string; }

const APPT_SPARK = [4, 6, 5, 8, 7, 9, 8, 12, 10, 12];
const LAB_SPARK  = [2, 4, 3, 6, 5, 7, 6, 8, 7, 8];
const RX_SPARK   = [1, 2, 2, 3, 4, 3, 4, 5, 5, 5];

function greetingByHour(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function getInitials(appt: Appointment): string {
  const u = appt.patient?.userId;
  return u ? `${u.firstName?.[0] ?? ''}${u.lastName?.[0] ?? ''}`.toUpperCase() : 'PT';
}

function getPatientName(appt: Appointment): string {
  const u = appt.patient?.userId;
  return u ? `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim() : 'Unknown Patient';
}

function labDotColor(lab: LabOrder): string {
  if (lab.priority === 'urgent' || lab.status === 'critical') return '#ef4444';
  if (lab.status === 'pending' || lab.status === 'processing') return '#f59e0b';
  return '#22c55e';
}

export function DoctorDashboard() {
  const user = useAppSelector(s => s.auth.user);
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const apptQ = useQuery<{ success: boolean; data: Appointment[] }>({
    queryKey: ['doctor-dashboard', 'appointments', today],
    queryFn: () => api.get(`/appointments?date=${today}`).then(r => r.data),
  });

  const labQ = useQuery<{ success: boolean; data: LabOrder[] }>({
    queryKey: ['doctor-dashboard', 'lab'],
    queryFn: () => api.get('/lab/orders?limit=5').then(r => r.data),
  });

  const rxQ = useQuery<{ success: boolean; data: Prescription[] }>({
    queryKey: ['doctor-dashboard', 'prescriptions'],
    queryFn: () => api.get('/pharmacy/prescriptions?status=active').then(r => r.data),
  });

  const todayAppts = apptQ.data?.data ?? [];
  const labOrders  = labQ.data?.data ?? [];
  const activePrescriptions = rxQ.data?.data ?? [];

  const criticalLabs = labOrders.filter(l => l.priority === 'urgent' || l.status === 'critical');

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
          {greetingByHour()}, Dr. {user?.firstName}
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {dateLabel} Â· {todayAppts.length} patients today
          {criticalLabs.length > 0 && ` Â· ${criticalLabs.length} critical lab result${criticalLabs.length > 1 ? 's' : ''} need review`}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard
          title="Today's Patients"    value={apptQ.isLoading ? 'â€¦' : apptQ.isError ? 'â€”' : todayAppts.length}
          trend={`${todayAppts.filter(a => a.status === 'confirmed').length} confirmed`} trendDir="up"
          color="green" icon="ðŸ“…" sparklineData={APPT_SPARK} isLoading={apptQ.isLoading}
        />
        <KpiCard
          title="Pending Lab Orders"  value={labQ.isLoading ? 'â€¦' : labQ.isError ? 'â€”' : labOrders.length}
          subtitle={`${criticalLabs.length} critical`}
          trend={criticalLabs.length > 0 ? `${criticalLabs.length} critical` : 'All normal'} trendDir={criticalLabs.length > 0 ? 'down' : 'neutral'}
          color="purple" icon="ðŸ§ª" sparklineData={LAB_SPARK} isLoading={labQ.isLoading}
        />
        <KpiCard
          title="Active Prescriptions" value={rxQ.isLoading ? 'â€¦' : rxQ.isError ? 'â€”' : activePrescriptions.length}
          trend="Active" trendDir="neutral"
          color="amber" icon="ðŸ’Š" sparklineData={RX_SPARK} isLoading={rxQ.isLoading}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Today's schedule */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/60">
            <h2 className="text-[13px] font-bold text-foreground">Today's Schedule</h2>
          </div>
          <div className="px-4 divide-y divide-border/60">
            {apptQ.isLoading && (
              <div className="space-y-3 py-3">
                {[1,2,3,4].map(i => <div key={i} className="h-9 bg-surface-container rounded-lg animate-pulse" />)}
              </div>
            )}
            {apptQ.isError && <p className="text-sm text-red-500 px-4 py-2">Failed to load schedule</p>}
            {!apptQ.isLoading && !apptQ.isError && todayAppts.length === 0 && (
              <p className="text-[12px] text-muted-foreground py-8 text-center">No patients scheduled for today</p>
            )}
            {todayAppts.slice(0, 6).map(appt => (
              <AppointmentRow
                key={appt._id}
                initials={getInitials(appt)}
                name={getPatientName(appt)}
                meta={[appt.doctor?.specialization, appt.reason, appt.patient?.patientId].filter(Boolean).join(' Â· ')}
                time={appt.timeSlot ?? 'â€”'}
                status={appt.status ?? 'scheduled'}
              />
            ))}
          </div>
          {/* Footer */}
          <div className="px-6 py-3 border-t border-border text-right">
            <Link to="/doctor/schedule" className="text-xs font-medium text-primary hover:text-indigo-800">
              Full schedule â†’
            </Link>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Quick actions */}
          <div className="bg-card rounded-2xl border border-border shadow-sm p-4">
            <h2 className="text-[13px] font-bold text-foreground mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: 'ðŸ’Š', label: 'Prescribe',         sub: 'New prescription',    to: '/doctor/prescriptions/new' },
                { icon: 'ðŸ§ª', label: 'Order Lab',         sub: 'Request test',        to: '/doctor/lab/new' },
                { icon: 'ðŸ“„', label: 'Issue Certificate', sub: 'Medical certificate', to: '/doctor/documents' },
                { icon: 'ðŸ“', label: 'Patient Notes',     sub: 'Clinical notes',      to: '/doctor/patients' },
              ].map(({ icon, label, sub, to }) => (
                <Link
                  key={label} to={to}
                  className="flex items-center gap-2 p-2.5 rounded-xl border border-border hover:border-secondary hover:bg-surface-container transition-colors group"
                >
                  <span className="text-base">{icon}</span>
                  <div>
                    <p className="text-[11px] font-bold text-foreground/90 group-hover:text-primary">{label}</p>
                    <p className="text-[10px] text-muted-foreground">{sub}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Lab results feed */}
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/60">
              <h2 className="text-[13px] font-bold text-foreground">ðŸ§ª Lab Results In</h2>
              <Link to="/doctor/lab" className="text-[11px] font-semibold text-primary hover:underline">View all â†’</Link>
            </div>
            <div className="px-4 py-1">
              {labQ.isLoading && <div className="h-16 animate-pulse bg-surface-low rounded-lg m-2" />}
              {labQ.isError && <p className="text-sm text-red-500 px-4 py-2">Failed to load lab results</p>}
              {!labQ.isLoading && !labQ.isError && labOrders.length === 0 && (
                <p className="text-[11px] text-muted-foreground py-4 text-center">No recent lab results</p>
              )}
              {labOrders.slice(0, 4).map(lab => {
                const dotColor = labDotColor(lab);
                const patName = lab.patient?.userId
                  ? `${lab.patient.userId.firstName ?? ''} ${lab.patient.userId.lastName ?? ''}`.trim()
                  : 'â€”';
                return (
                  <AlertItem key={lab._id} dotColor={dotColor}
                    time={lab.createdAt ? new Date(lab.createdAt).toLocaleDateString() : undefined}
                  >
                    {(lab.priority === 'urgent' || lab.status === 'critical') && <strong>URGENT â€” </strong>}
                    {lab.testName ?? 'Lab result'}{patName !== 'â€”' && ` Â· ${patName}`}
                  </AlertItem>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
