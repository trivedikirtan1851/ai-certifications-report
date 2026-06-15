import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { LogIn, Shield, Users } from "lucide-react";

export default function Login() {
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to access your AI Certification dashboard</p>
        </div>

        {/* Login Options */}
        <div className="space-y-4">
          {/* Manus OAuth Login */}
          <Card className="premium-card p-6 space-y-4">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <LogIn className="w-5 h-5 text-accent" />
              Sign in with Manus
            </h2>
            <p className="text-sm text-muted-foreground">
              Use your Manus account to access all features
            </p>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              size="lg"
            >
              Sign in with Manus
            </Button>
          </Card>

          {/* Demo Access */}
          <Card className="premium-card p-6 space-y-4">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              Demo Access
            </h2>
            <p className="text-sm text-muted-foreground">
              Explore the platform without signing in
            </p>
            <Button
              onClick={() => setLocation("/")}
              variant="outline"
              size="lg"
              className="w-full"
            >
              Continue as Guest
            </Button>
          </Card>

          {/* Admin Access */}
          <Card className="premium-card p-6 space-y-4 border-accent/50">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              Admin Access
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in to manage certifications and reviews
            </p>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              size="lg"
            >
              Admin Sign in
            </Button>
          </Card>
        </div>

        {/* Features */}
        <div className="space-y-4">
          <h3 className="font-semibold text-foreground text-center">Features Available After Login</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-sm text-center p-3 bg-gray-50 rounded-lg">
              <p className="font-medium text-foreground">Save Certifications</p>
              <p className="text-xs text-muted-foreground">Build your favorites list</p>
            </div>
            <div className="text-sm text-center p-3 bg-gray-50 rounded-lg">
              <p className="font-medium text-foreground">Take Quizzes</p>
              <p className="text-xs text-muted-foreground">Get recommendations</p>
            </div>
            <div className="text-sm text-center p-3 bg-gray-50 rounded-lg">
              <p className="font-medium text-foreground">Write Reviews</p>
              <p className="text-xs text-muted-foreground">Share your experience</p>
            </div>
            <div className="text-sm text-center p-3 bg-gray-50 rounded-lg">
              <p className="font-medium text-foreground">Compare Options</p>
              <p className="text-xs text-muted-foreground">Side-by-side analysis</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}
