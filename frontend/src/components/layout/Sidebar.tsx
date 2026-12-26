import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { usePermissions } from '@/hooks/usePermissions';
import type { AuthUser } from '@/store/authSlice';
import {
  LayoutDashboard, Users, Calendar, FileText, FlaskConical,
  Pill, Package, Award, BarChart3, Settings, LogOut, Menu, ChevronRight, X
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  roles: Array<AuthUser['role']>;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'doctor', 'nurse', 'receptionist', 'patient'] },
  { label: 'Patients', href: '/admin/patients', icon: Users, roles: ['admin', 'doctor', 'nurse', 'receptionist'] },
  { label: 'Appointments', href: '/patient/appointments', icon: Calendar, roles: ['patient'] },
  { label: 'Schedule', href: '/doctor/schedule', icon: Calendar, roles: ['doctor'] },
  { label: 'Billing', href: '/admin/billing', icon: FileText, roles: ['admin', 'receptionist'] },
  { label: 'My Bills', href: '/patient/billing', icon: FileText, roles: ['patient'] },
  { label: 'Lab Orders', href: '/doctor/lab', icon: FlaskConical, roles: ['doctor'] },
  { label: 'Lab Results', href: '/patient/lab', icon: FlaskConical, roles: ['patient'] },
  { label: 'Lab Management', href: '/admin/lab', icon: FlaskConical, roles: ['admin', 'nurse'] },
  { label: 'Prescriptions', href: '/doctor/prescriptions', icon: Pill, roles: ['doctor'] },
  { label: 'Dispensing Queue', href: '/nurse/dispensing', icon: Pill, roles: ['nurse'] },
  { label: 'My Prescriptions', href: '/patient/prescriptions', icon: Pill, roles: ['patient'] },
  { label: 'Pharmacy', href: '/admin/pharmacy', icon: Pill, roles: ['admin'] },
  { label: 'Inventory', href: '/admin/inventory', icon: Package, roles: ['admin'] },
  { label: 'Inventory', href: '/nurse/inventory', icon: Package, roles: ['nurse'] },
  { label: 'Documents', href: '/doctor/documents', icon: Award, roles: ['doctor'] },
  { label: 'My Documents', href: '/patient/documents', icon: Award, roles: ['patient'] },
  { label: 'Documents', href: '/admin/documents', icon: Award, roles: ['admin'] },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3, roles: ['admin'] },
  { label: 'Settings', href: '/admin/settings', icon: Settings, roles: ['admin'] },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ mobileOpen = false, onCloseMobile }: SidebarProps) {
  const { user } = usePermissions();
  const { logoutMutation } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const visibleItems = NAV_ITEMS.filter(item => user && item.roles.includes(user.role));

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Primary HMS Navigation"
        className={cn(
          'flex flex-col h-full bg-surface-low/95 backdrop-blur-md border-r border-border transition-all duration-200 shrink-0',
          'fixed inset-y-0 left-0 z-40 lg:static',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          collapsed ? 'w-[72px]' : 'w-64'
        )}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/logo.png"
                alt="SHIVAM ITCS HMS"
                className="w-9 h-9 rounded-lg object-contain bg-card p-0.5 border border-border shrink-0"
              />
              <div className="leading-tight min-w-0">
                <span className="font-bold text-sm text-foreground tracking-tight block truncate">SHIVAM ITCS</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary block">HMS Clinical</span>
              </div>
            </div>
          )}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCollapsed(!collapsed)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex p-1.5 rounded-lg border border-border bg-card text-muted-foreground hover:bg-surface-container hover:text-foreground transition-colors"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="lg:hidden p-1.5 rounded-lg border border-border bg-card text-muted-foreground hover:bg-surface-container hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {visibleItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={onCloseMobile}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) => cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all duration-150',
                isActive
                  ? 'bg-gradient-to-r from-[#0F5132] to-[#047857] text-white shadow-sm shadow-emerald-950/20'
                  : 'text-muted-foreground hover:bg-surface-container hover:text-foreground'
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User + logout */}
        <div className="p-3 border-t border-border">
          {!collapsed && user && (
            <div className="px-3 py-2 mb-1.5 rounded-lg bg-surface-container/60">
              <p className="text-sm font-bold text-foreground truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-secondary font-medium capitalize">{user.role}</p>
            </div>
          )}
          <button
            onClick={() => logoutMutation.mutate()}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-bold text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
