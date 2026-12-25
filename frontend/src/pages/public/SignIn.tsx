import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Lock, HeartPulse, Eye, EyeOff, Moon, Sun, UserPlus } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageTransition } from '@/components/ui/motion';

const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});
type SignInForm = z.infer<typeof signInSchema>;

export function SignIn() {
  const { loginMutation, googleLoginMutation } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/dashboard';
  const [showPassword, setShowPassword] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const hasGoogleClient = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SignInForm) => {
    loginMutation.mutate(data, {
      onSuccess: () => navigate(from, { replace: true }),
    });
  };

  const fillDemo = (email: string, password: string) => {
    setValue('email', email, { shouldValidate: true });
    setValue('password', password, { shouldValidate: true });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background text-foreground">
      {/* Left Clinical Brand & Trust Panel */}
      <section className="lg:col-span-5 bg-[#0F5132] dark:bg-[#04110B] text-white p-8 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1a6b44] dark:border-border">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="SHIVAM ITCS HMS"
              className="w-10 h-10 rounded-lg object-contain bg-white p-1"
            />
            <div>
              <p className="font-bold text-lg tracking-tight text-white">SHIVAM ITCS</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#97F5CC]">
                Hospital Management System
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#264D44] text-[#94BDB1] font-mono text-xs">
            v4.8 Clinical
          </span>
        </div>

        <div className="my-10 flex flex-col gap-6 max-w-md">
          <h1 className="font-display text-3xl lg:text-4xl font-semibold leading-tight text-white">
            Calm, unified clinical operations across every ward.
          </h1>
          <p className="text-base text-[#C8EAD5] leading-relaxed">
            Access outpatient schedules, inpatient pharmacy queues, diagnostic lab alerts, and patient self-service records from one audited clinical workspace.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-5 border-t border-white/15">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#95D4AC] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">HIPAA &amp; NABH Audited Access</p>
                <p className="text-xs text-[#B5DFC5]">Role-scoped sessions with immutable clinical audit logging.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-[#95D4AC] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">End-to-End 256-Bit TLS</p>
                <p className="text-xs text-[#B5DFC5]">Encrypted HL7 FHIR &amp; clinical telemetry transport.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HeartPulse className="w-5 h-5 text-[#95D4AC] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">99.98% Ward Availability</p>
                <p className="text-xs text-[#B5DFC5]">Redundant failover across ICU, pharmacy, and lab terminals.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#A9D8BC]">
          <span>IT Helpdesk: Ext. 4400 · 24/7 Clinical Desk</span>
          <span className="font-mono tabular-nums">SHIVAM-HMS</span>
        </div>
      </section>

      {/* Right Auth Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-between p-6 lg:p-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
            <span className="text-xs font-bold text-muted-foreground">All Clinical Services Operational</span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Toggle dark mode"
            onClick={() => setIsDark(!isDark)}
            className="bg-card border-border"
          >
            {isDark ? <Sun className="w-4 h-4 text-secondary" /> : <Moon className="w-4 h-4 text-muted-foreground" />}
          </Button>
        </div>

        <PageTransition className="w-full max-w-md mx-auto my-auto py-8">
          <Card className="bg-card border-border shadow-sm">
            <CardHeader className="space-y-1.5">
              <CardTitle className="font-display text-3xl font-semibold text-foreground">
                Sign in to SHIVAM ITCS
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Enter your clinical staff or registered patient credentials to continue.
              </p>
            </CardHeader>
            <CardContent className="space-y-5">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@shivamitcs.org"
                    {...register('email')}
                  />
                  {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className="pr-10"
                      {...register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-destructive text-xs">{errors.password.message}</p>}
                </div>

                {loginMutation.isError && (
                  <p className="text-destructive text-sm text-center bg-destructive/10 py-2 rounded-md">
                    Invalid email or password
                  </p>
                )}

                <Button type="submit" className="w-full font-bold" disabled={loginMutation.isPending}>
                  {loginMutation.isPending ? 'Signing in...' : 'Sign In to Portal'}
                </Button>
              </form>

              {hasGoogleClient && (
                <div className="space-y-3">
                  <div className="relative flex items-center justify-center">
                    <div className="border-t border-border w-full" />
                    <span className="bg-card px-2.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Or
                    </span>
                    <div className="border-t border-border w-full" />
                  </div>
                  <div className="flex justify-center">
                    <GoogleLogin
                      onSuccess={(credentialResponse) => {
                        if (!credentialResponse.credential) {
                          toast.error('Google did not return an ID token');
                          return;
                        }
                        googleLoginMutation.mutate(credentialResponse.credential, {
                          onSuccess: () => navigate(from, { replace: true }),
                          onError: () => toast.error('Google sign-in failed'),
                        });
                      }}
                      onError={() => toast.error('Google sign-in was cancelled or failed')}
                      theme={isDark ? 'filled_black' : 'outline'}
                      shape="rectangular"
                      width="360"
                    />
                  </div>
                </div>
              )}

              {import.meta.env.DEV && (
                <div className="rounded-lg border border-border bg-surface-low p-3 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Demo Review Quick-Fill (Dev)
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fillDemo('admin@shivamitcs.org', 'Admin@1234')}
                      className="text-xs font-bold bg-card"
                    >
                      Fill Admin
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fillDemo('patient@shivamitcs.org', 'Patient@1234')}
                      className="text-xs font-bold bg-card"
                    >
                      Fill Patient
                    </Button>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-border text-center space-y-2.5">
                <p className="text-xs text-muted-foreground">New outpatient or family caregiver?</p>
                <Link
                  to="/sign-up"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-border bg-surface-low hover:bg-surface-container text-primary text-sm font-bold transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Patient Account</span>
                </Link>
              </div>
            </CardContent>
          </Card>
        </PageTransition>

        <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 SHIVAM ITCS Healthcare Systems</span>
          <span>Engineered by Vijay &amp; Ajay Paliwal</span>
        </footer>
      </main>
    </div>
  );
}
