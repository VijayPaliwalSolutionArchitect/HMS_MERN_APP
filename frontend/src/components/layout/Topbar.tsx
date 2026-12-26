import { Bell, Moon, Sun, Search, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAppSelector } from '@/store/hooks';

interface TopbarProps {
  onOpenMobileMenu?: () => void;
}

export function Topbar({ onOpenMobileMenu }: TopbarProps) {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const user = useAppSelector(s => s.auth.user);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const initials = user
    ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()
    : 'HM';

  return (
    <header className="h-16 border-b border-border bg-surface-low/90 backdrop-blur-md flex items-center justify-between px-4 md:px-6 gap-3 shrink-0">
      <div className="flex items-center gap-2.5 flex-1 max-w-md">
        {onOpenMobileMenu && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden h-9 w-9 shrink-0 bg-card border-border"
          >
            <Menu className="w-4 h-4" />
          </Button>
        )}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            aria-label="Global HMS search"
            placeholder="Search patients, MRN, appointments..."
            className="pl-9 h-9 bg-card border-border focus-visible:ring-secondary"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-border text-xs font-bold text-secondary">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
          <span>Clinical Services Live</span>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={toggleDark}
          aria-label="Toggle dark mode"
          className="h-9 w-9 bg-card border-border hover:bg-surface-container"
        >
          {isDark ? <Sun className="w-4 h-4 text-secondary" /> : <Moon className="w-4 h-4 text-muted-foreground" />}
        </Button>

        <Button
          variant="outline"
          size="icon"
          aria-label="Notifications"
          className="relative h-9 w-9 bg-card border-border hover:bg-surface-container"
        >
          <Bell className="w-4 h-4 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" aria-hidden="true" />
        </Button>

        {user && (
          <div className="flex items-center gap-2.5 pl-2 border-l border-border">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0F5132] to-[#0D9488] text-white flex items-center justify-center text-xs font-bold shadow-sm">
              {initials}
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-xs font-bold text-foreground">{user.firstName} {user.lastName}</p>
              <Badge variant="secondary" className="mt-0.5 text-[10px] px-1.5 py-0 capitalize bg-secondary/15 text-secondary border-0">
                {user.role}
              </Badge>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
