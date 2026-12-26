import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageTransition } from '@/components/ui/motion';

export function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background bg-clinical-mesh p-4">
      <PageTransition className="w-full max-w-md">
        <Card className="text-center border-border bg-card shadow-sm">
          <CardHeader>
            <div className="w-14 h-14 rounded-2xl bg-destructive/15 mx-auto mb-3 flex items-center justify-center text-destructive">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <CardTitle className="font-display text-2xl text-destructive">Access Denied</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              You do not have permission to access this clinical workspace. Please contact your SHIVAM ITCS administrator if you believe this is an error.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
              <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
            </div>
          </CardContent>
        </Card>
      </PageTransition>
    </div>
  );
}
