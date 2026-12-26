import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAppSelector } from '@/store/hooks';
import { KpiCard } from '@/components/Shared/KpiCard';
import { AppointmentRow } from '@/components/Shared/AppointmentRow';
import { AlertItem } from '@/components/Shared/AlertItem';
import { StatBar } from '@/components/Shared/StatBar';
import { StaggerGrid, StaggerItem } from '@/components/ui/motion';
import { cn } from '@/lib/utils';

// Minimal types for dashboard queries
interface Patient { _id: string; }
interface LabOrder {
  _id: string; orderId?: string; testName?: string;
  status?: string; priority?: string; createdAt?: string;
  patient?: { patientId?: string; userId?: { firstName?: string; lastName?: string } };
  doctor?: { userId?: { firstName?: string; lastName?: string } };
}
interface Appointment {
  _id: string; timeSlot?: string; status?: string; type?: string; reason?: string;
  patient?: { patientId?: string; userId?: { firstName?: string; lastName?: string } };
  doctor?: { specialization?: string; userId?: { firstName?: string; lastName?: string } };
}
interface InventoryItem { _id: string; name?: string; }

const DEPT_STATS = [
  { label: 'Cardiology',   value: 82, color: '#0F5132' },
  { label: 'General Med',  value: 67, color: '#047857' },
  { label: 'Orthopedics',  value: 45, color: '#52796F' },
  { label: 'Neurology',    value: 58, color: '#10b981' },
];

const PATIENT_SPARK  = [40, 45, 38, 52, 48, 60, 55, 70, 65, 80];
const APPT_SPARK     = [20, 28, 22, 35, 30, 42, 38, 48, 44, 50];
const REVENUE_SPARK  = [30, 40, 35, 50, 45, 58, 52, 65, 60, 75];
const STAFF_SPARK    = [28, 30, 29, 32, 31, 33, 30, 32, 31, 32];

function greetingByHour(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function getInitials(a?: Appointment | null): string {
  const u = a?.patient?.userId;
  return u ? `${u.firstName?.[0] ?? ''}${u.lastName?.[0] ?? ''}`.toUpperCase() : 'PT';
}

function getPatientName(a: Appointment): string {
  const u = a.patient?.userId;
  return u ? `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim() : 'Unknown Patient';
}

function getDoctorMeta(a: Appointment): string {
  const u = a.doctor?.userId;
  const spec = a.doctor?.specialization ?? '';
  return u ? `${spec} Â· Dr. ${u.firstName ?? ''} ${u.lastName ?? ''}`.trim() : spec;
}

export function AdminDashboard() {
  const user = useAppSelector(s => s.auth.user);
  const [apptTab, setApptTab] = useState<'today' | 'upcoming'>('today');

  const patientsQ = useQuery<{ success: boolean; data: Patient[] }>({
    queryKey: ['admin-dash', 'patients'],
    queryFn: () => api.get('/patients?limit=1000').then(r => r.data),
  });

  const apptQ = useQuery<{ success: boolean; data: Appointment[] }>({
    queryKey: ['appointments', 'today'],
    queryFn: () => api.get('/appointments?date=today&limit=5').then(r => r.data),
  });

  const upcomingQ = useQuery<{ success: boolean; data: Appointment[] }>({
    queryKey: ['appointments', 'upcoming'],
    queryFn: () => api.get('/appointments?status=scheduled,confirmed&limit=5').then(r => r.data),
  });

  const revenueQ = useQuery<{ revenue: number }>({
    queryKey: ['billing-revenue-mtd'],
    queryFn: () => api.get('/billing/revenue-mtd').then(r => r.data),
  });

  const labQ = useQuery<{ success: boolean; data: LabOrder[] }>({
    queryKey: ['admin-dash', 'lab'],
    queryFn: () => api.get('/lab/orders?status=pending,processing&limit=5').then(r => r.data),
  });

  const lowStockQ = useQuery<{ success: boolean; data: InventoryItem[] }>({
    queryKey: ['inventory-low'],
    queryFn: () => api.get('/inventory?belowReorder=true&limit=1').then(r => r.data),
  });

  const totalPatients = patientsQ.data?.data?.length ?? 0;
  const todayAppts    = apptQ.data?.data ?? [];
  const upcomingAppts = upcomingQ.data?.data ?? [];
  const pendingLabs   = labQ.data?.data ?? [];

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const alerts = [
    ...(pendingLabs.filter((l: LabOrder) => l.priority === 'urgent').slice(0, 1).map((l: LabOrder) => ({
      dotColor: '#ef4444', text: `Critical lab result â€” Patient ${l.patient?.patientId || 'unknown'}`, time: new Date(l.createdAt ?? '').toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})
    }))),
    ...(lowStockQ.data?.data?.slice(0, 1).map((item: InventoryItem) => ({
      dotColor: '#f59e0b', text: `Low stock: ${item.name}`, time: 'Now'
    })) || []),
    { dotColor: '#22c55e', text: 'Invoice paid â€” INV-0108', time: '2h ago' },
  ].slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
            {greetingByHour()}, {user?.firstName}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {dateLabel} Â· SHIVAM ITCS Command-Center
          </p>
        </div>
        <Link
          to="/admin/analytics"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-foreground bg-primary hover:bg-secondary px-4 py-2 rounded-lg transition-colors"
        >
          <span>View Analytics â†’</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StaggerItem>
          <KpiCard
            title="Total Patients"     value={patientsQ.isLoading ? 'â€¦' : patientsQ.isError ? 'â€”' : totalPatients.toLocaleString()}
            trend="12% this month"     trendDir="up"
            color="blue"              icon="ðŸ¥"
            sparklineData={PATIENT_SPARK}
            isLoading={patientsQ.isLoading}
          />
        </StaggerItem>
        <StaggerItem>
          <KpiCard
            title="Appointments Today" value={apptQ.isLoading ? 'â€¦' : todayAppts.length}
            trend={`${todayAppts.filter(a => a.status === 'scheduled').length} pending`} trendDir="neutral"
            color="green"             icon="ðŸ“…"
            sparklineData={APPT_SPARK}
            isLoading={apptQ.isLoading}
          />
        </StaggerItem>
        <StaggerItem>
          <KpiCard
            title="Revenue (MTD)"      value={revenueQ.isLoading ? 'â€¦' : revenueQ.isError ? 'â€”' : `$${((revenueQ.data?.revenue || 0) / 1000).toFixed(1)}K`}
            trend="8.2% vs last month" trendDir="up"
            color="amber"             icon="ðŸ’°"
            sparklineData={REVENUE_SPARK}
            isLoading={revenueQ.isLoading}
          />
        </StaggerItem>
        <StaggerItem>
          <KpiCard
            title="Staff on Duty"      value="32"
            trend="4 on leave"         trendDir="neutral"
            color="purple"            icon="ðŸ‘¥"
            sparklineData={STAFF_SPARK}
          />
        </StaggerItem>
      </StaggerGrid>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Appointments card - takes 2 cols */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <h2 className="text-sm font-bold text-foreground">Appointments</h2>
            <div className="flex items-center gap-3">
              <div className="flex gap-1 bg-surface-container rounded-lg p-0.5">
                {(['today','upcoming'] as const).map(tab => (
                  <button key={tab} onClick={() => setApptTab(tab)}
                    className={cn('px-3 py-1 text-xs font-bold rounded-md transition-colors capitalize',
                      apptTab === tab ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground')}>
                    {tab}
                  </button>
                ))}
              </div>
              <Link to="/admin/patients" className="text-xs font-bold text-primary hover:underline">
                View all â†’
              </Link>
            </div>
          </div>
          <div className="px-4 divide-y divide-border/60">
            {apptTab === 'today' && (
              <>
                {apptQ.isLoading && (
                  <div className="space-y-3 py-3">
                    {[1,2,3].map(i => <div key={i} className="h-9 bg-surface-container rounded-lg animate-pulse" />)}
                  </div>
                )}
                {!apptQ.isLoading && todayAppts.length === 0 && (
                  <p className="text-[12px] text-muted-foreground py-6 text-center">No appointments scheduled today</p>
                )}
                {todayAppts.map(appt => (
                  <AppointmentRow
                    key={appt._id}
                    initials={getInitials(appt)}
                    name={getPatientName(appt)}
                    meta={getDoctorMeta(appt)}
                    time={appt.timeSlot ?? 'â€”'}
                    status={appt.status ?? 'scheduled'}
                  />
                ))}
              </>
            )}
            {apptTab === 'upcoming' && (
              <>
                {upcomingQ.isLoading && (
                  <div className="space-y-3 py-3">
                    {[1,2,3].map(i => <div key={i} className="h-9 bg-surface-container rounded-lg animate-pulse" />)}
                  </div>
                )}
                {!upcomingQ.isLoading && upcomingAppts.length === 0 && (
                  <p className="text-[12px] text-muted-foreground py-6 text-center">No upcoming appointments</p>
                )}
                {upcomingAppts.map(appt => (
                  <AppointmentRow
                    key={appt._id}
                    initials={getInitials(appt)}
                    name={getPatientName(appt)}
                    meta={getDoctorMeta(appt)}
                    time={appt.timeSlot ?? 'â€”'}
                    status={appt.status ?? 'scheduled'}
                  />
                ))}
              </>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <div className="bg-card rounded-xl border border-border shadow-sm p-4">
            <h2 className="text-sm font-bold text-foreground mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: 'ðŸ‘¤', label: 'New Patient',   sub: 'Register',      to: '/admin/patients' },
                { icon: 'ðŸ“…', label: 'Book Appointment', sub: 'Schedule visit', to: '/admin/billing' },
                { icon: 'ðŸ’°', label: 'Billing',       sub: 'Manage bills',  to: '/admin/billing' },
                { icon: 'ðŸ‘¥', label: 'Staff',         sub: 'Manage team',   to: '/admin/staff' },
              ].map(({ icon, label, sub, to }) => (
                <Link
                  key={label} to={to}
                  className="flex items-center gap-2 p-2.5 rounded-xl border border-border bg-surface-low/50 hover:border-secondary hover:bg-surface-container transition-colors group"
                >
                  <span className="text-base">{icon}</span>
                  <div>
                    <p className="text-xs font-bold text-foreground group-hover:text-primary">{label}</p>
                    <p className="text-[10px] text-muted-foreground">{sub}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Live Alerts */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h2 className="text-sm font-bold text-foreground">Live Alerts</h2>
            </div>
            <div className="px-4 py-1">
              {alerts.map((a) => <AlertItem key={a.text} dotColor={a.dotColor} time={a.time}>{a.text}</AlertItem>)}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom grid â€” department load + pending labs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card rounded-xl border border-border shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-foreground">Department Load</h2>
            <Link to="/admin/analytics" className="text-xs text-primary hover:underline font-bold">View report â†’</Link>
          </div>
          {DEPT_STATS.map(d => (
            <StatBar key={d.label} label={d.label} value={d.value} max={100} color={d.color} />
          ))}
        </div>

        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h2 className="text-sm font-bold text-foreground">Pending Lab Orders</h2>
            <Link to="/admin/lab" className="text-xs text-primary hover:underline font-bold">View all â†’</Link>
          </div>
          <div className="px-4 divide-y divide-border/60">
            {labQ.isLoading && (
              <div className="space-y-2 py-3">
                {[1,2,3].map(i => <div key={i} className="h-7 bg-surface-container rounded animate-pulse" />)}
              </div>
            )}
            {labQ.isError && <p className="text-sm text-red-500 px-4 py-2">Failed to load lab orders</p>}
            {!labQ.isLoading && pendingLabs.length === 0 && (
              <p className="text-[12px] text-muted-foreground py-6 text-center">No pending lab orders</p>
            )}
            {pendingLabs.map(lab => {
              const patName = lab.patient?.userId
                ? `${lab.patient.userId.firstName ?? ''} ${lab.patient.userId.lastName ?? ''}`.trim()
                : lab.patient?.patientId ?? 'â€”';
              const docName = lab.doctor?.userId
                ? `Dr. ${lab.doctor.userId.firstName ?? ''} ${lab.doctor.userId.lastName ?? ''}`.trim()
                : 'Unknown';
              const createdLabel = lab.createdAt
                ? new Date(lab.createdAt).toLocaleDateString() : 'â€”';
              return (
                <div key={lab._id} className="flex items-center gap-3 py-2.5">
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-foreground truncate">{lab.testName ?? lab.orderId ?? 'â€”'}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{patName} Â· {docName} Â· {createdLabel}</p>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                    lab.priority === 'urgent' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {lab.status ?? 'Pending'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
