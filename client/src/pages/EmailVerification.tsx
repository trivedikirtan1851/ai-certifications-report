import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function EmailVerification() {
  const [, setLocation] = useLocation();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Get token from URL
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Invalid verification link");
      return;
    }

    // Simulate email verification
    setTimeout(() => {
      setStatus("success");
      setMessage("Your email has been verified successfully!");
    }, 2000);
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12">
      <div className="w-full max-w-md">
        <Card className="premium-card p-8 space-y-6">
          {/* Status Icon */}
          <div className="flex justify-center">
            {status === "loading" && (
              <Loader2 className="w-12 h-12 text-accent animate-spin" />
            )}
            {status === "success" && (
              <CheckCircle className="w-12 h-12 text-green-500" />
            )}
            {status === "error" && (
              <AlertCircle className="w-12 h-12 text-red-500" />
            )}
          </div>

          {/* Message */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              {status === "loading" && "Verifying Email..."}
              {status === "success" && "Email Verified!"}
              {status === "error" && "Verification Failed"}
            </h1>
            <p className="text-muted-foreground">{message}</p>
          </div>

          {/* Action Button */}
          <div className="space-y-3">
            {status === "success" && (
              <Button
                onClick={() => setLocation("/login")}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                Go to Login
              </Button>
            )}
            {status === "error" && (
              <Button
                onClick={() => setLocation("/login")}
                variant="outline"
                size="lg"
                className="w-full"
              >
                Back to Login
              </Button>
            )}
          </div>

          {/* Info */}
          <div className="text-center text-sm text-muted-foreground">
            {status === "loading" && (
              <p>Please wait while we verify your email address...</p>
            )}
            {status === "success" && (
              <p>You can now sign in with your verified email account</p>
            )}
            {status === "error" && (
              <p>The verification link may have expired. Please try signing up again.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
