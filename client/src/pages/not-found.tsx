import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="max-w-md text-center">
        <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-destructive" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4">404 Error</h1>
        <p className="text-muted-foreground mb-8">
          The page you are looking for has been moved, deleted, or possibly quarantined by our security protocols.
        </p>
        <Button onClick={() => window.location.href = '/'} size="lg" className="w-full">
          Return to Safety
        </Button>
      </div>
    </div>
  );
}
