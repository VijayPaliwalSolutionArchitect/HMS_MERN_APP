import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PageTransition } from '@/components/ui/motion';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background bg-clinical-mesh p-4">
      <PageTransition className="text-center space-y-6 max-w-md">
        <div className="space-y-2">
          <h1 className="font-display text-8xl font-semibold bg-gradient-to-r from-[#0F5132] via-[#047857] to-[#0D9488] bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="font-display text-2xl font-semibold text-foreground">Page Not Found</h2>
          <p className="text-muted-foreground">
            The clinical route you requested does not exist or has been relocated.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
          <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
        </div>
      </PageTransition>
    </div>
  );
}
