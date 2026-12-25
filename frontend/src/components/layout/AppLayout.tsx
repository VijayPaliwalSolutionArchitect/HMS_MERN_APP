import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { PageTransition } from '@/components/ui/motion';

export function AppLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto bg-background p-4 md:p-6 lg:p-8">
          <PageTransition key={location.pathname} className="max-w-[1440px] mx-auto">
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
