import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { ShieldCheck, CalendarCheck2, FileText, Moon, Sun, ArrowLeft } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials, AuthUser } from '@/store/authSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageTransition } from '@/components/ui/motion';

const signUpSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});
type SignUpForm = z.infer<typeof signUpSchema>;

export function SignUp() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { googleLoginMutation } = useAuth();
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const hasGoogleClient = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const { register, handleSubmit, formState: { errors } } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
  });

  const registerMutation = useMutation({
    mutationFn: (data: SignUpForm) =>
      api.post<{ data: { user: AuthUser; accessToken: string } }>('/auth/register', data),
    onSuccess: ({ data }) => {
      dispatch(setCredentials({ user: data.data.user, accessToken: data.data.accessToken }));
      navigate('/dashboard', { replace: true });
    },
  });

  const onSubmit = (data: SignUpForm) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background text-foreground">
      {/* Left Brand Panel */}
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
                Patient Self-Service
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#264D44] text-[#94BDB1] font-mono text-xs">
            Patient Portal
          </span>
        </div>

        <div className="my-10 flex flex-col gap-6 max-w-md">
          <h1 className="font-display text-3xl lg:text-4xl font-semibold leading-tight text-white">
            Your medical records, appointments, and labs in one place.
          </h1>
          <p className="text-base text-[#C8EAD5] leading-relaxed">
            Register as a patient to book specialist consultations, view lab reports, track prescriptions, and download verified PDF invoices.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-5 border-t border-white/15">
            <div className="flex items-start gap-3">
              <CalendarCheck2 className="w-5 h-5 text-[#95D4AC] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">Instant Appointment Booking</p>
                <p className="text-xs text-[#B5DFC5]">Choose specialists and time slots with live confirmation.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-[#95D4AC] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">Digital Lab Reports &amp; Rx</p>
                <p className="text-xs text-[#B5DFC5]">View finalized diagnostic results and active prescriptions anytime.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#95D4AC] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">Private &amp; Encrypted</p>
                <p className="text-xs text-[#B5DFC5]">Protected under SHIVAM ITCS clinical data privacy standards.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#A9D8BC]">
          <span>24/7 Patient Care Desk · Ext. 4400</span>
          <span className="font-mono tabular-nums">SHIVAM-HMS</span>
        </div>
      </section>

      {/* Right Registration Panel */}
      <main className="lg:col-span-7 flex flex-col justify-between p-6 lg:p-12">
        <div className="flex items-center justify-between">
          <Link to="/sign-in" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </Link>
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
                Create patient account
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                SHIVAM ITCS HMS — Register for outpatient &amp; portal access.
              </p>
            </CardHeader>
            <CardContent className="space-y-5">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wider">First Name</Label>
                    <Input id="firstName" placeholder="Aarav" {...register('firstName')} />
                    {errors.firstName && <p className="text-destructive text-xs">{errors.firstName.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wider">Last Name</Label>
                    <Input id="lastName" placeholder="Sharma" {...register('lastName')} />
                    {errors.lastName && <p className="text-destructive text-xs">{errors.lastName.message}</p>}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider">Email Address</Label>
                  <Input id="email" type="email" placeholder="name@example.com" {...register('email')} />
                  {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider">Password</Label>
                  <Input id="password" type="password" placeholder="Minimum 8 characters" {...register('password')} />
                  {errors.password && <p className="text-destructive text-xs">{errors.password.message}</p>}
                </div>
                {registerMutation.isError && (
                  <p className="text-destructive text-sm text-center bg-destructive/10 py-2 rounded-md">
                    Registration failed. Email may already exist.
                  </p>
                )}
                <Button type="submit" className="w-full font-bold" disabled={registerMutation.isPending}>
                  {registerMutation.isPending ? 'Creating account...' : 'Create Account'}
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
                      text="signup_with"
                      onSuccess={(credentialResponse) => {
                        if (!credentialResponse.credential) {
                          toast.error('Google did not return an ID token');
                          return;
                        }
                        googleLoginMutation.mutate(credentialResponse.credential, {
                          onSuccess: () => navigate('/dashboard', { replace: true }),
                          onError: () => toast.error('Google sign-up failed'),
                        });
                      }}
                      onError={() => toast.error('Google sign-up was cancelled or failed')}
                      theme={isDark ? 'filled_black' : 'outline'}
                      shape="rectangular"
                      width="360"
                    />
                  </div>
                </div>
              )}

              <p className="text-center text-sm text-muted-foreground pt-2 border-t border-border">
                Already have an account?{' '}
                <Link to="/sign-in" className="text-primary font-bold hover:underline">
                  Sign in
                </Link>
              </p>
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
