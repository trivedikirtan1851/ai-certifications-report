import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { LogIn, Shield, Users } from "lucide-react";

export default function Login() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="text-center space-y-2 mb-12">
          <h1 className="text-5xl font-bold text-foreground">Welcome to AI Certifications</h1>
          <p className="text-lg text-muted-foreground">Choose your login option to get started</p>
        </div>

        {/* Two Column Layout - User and Admin */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* USER SECTION */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-accent" />
              For Users
            </h2>

            {/* User - Manus Login */}
            <Card className="premium-card p-6 space-y-4 border-2 border-accent/30 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground text-lg">Sign in with Manus</h3>
              <p className="text-sm text-muted-foreground">
                Access your personalized dashboard, save certifications, take quizzes, and write reviews
              </p>
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign in with Manus
              </Button>
            </Card>

            {/* User - Demo Access */}
            <Card className="premium-card p-6 space-y-4">
              <h3 className="font-semibold text-foreground text-lg">Continue as Guest</h3>
              <p className="text-sm text-muted-foreground">
                Explore all certifications, take quizzes, and compare options without signing in
              </p>
              <Button
                onClick={() => setLocation("/")}
                variant="outline"
                size="lg"
                className="w-full border-2 border-accent/30 hover:border-accent/60"
              >
                Continue as Guest
              </Button>
            </Card>

            {/* User - Social Login */}
            <Card className="premium-card p-6 space-y-4">
              <h3 className="font-semibold text-foreground text-lg">Social Login</h3>
              <p className="text-sm text-muted-foreground">
                Sign in with Google or GitHub
              </p>
              <Button
                onClick={() => setLocation("/social-login")}
                variant="outline"
                size="lg"
                className="w-full border-2 border-accent/30 hover:border-accent/60"
              >
                Sign in with Social Account
              </Button>
            </Card>

            {/* User - Forgot Password */}
            <div className="text-center">
              <Button
                onClick={() => setLocation("/forgot-password")}
                variant="ghost"
                className="text-accent hover:bg-accent/10"
              >
                Forgot your password?
              </Button>
            </div>

            {/* User Features */}
            <Card className="premium-card p-4 bg-accent/5 border-accent/20">
              <h4 className="font-semibold text-foreground mb-3 text-sm">User Features:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✅ Save favorite certifications</li>
                <li>✅ Take recommendation quizzes</li>
                <li>✅ Compare certifications</li>
                <li>✅ Write and read reviews</li>
                <li>✅ Track learning progress</li>
              </ul>
            </Card>
          </div>

          {/* ADMIN SECTION */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-accent" />
              For Admins
            </h2>

            {/* Admin - Manus Login */}
            <Card className="premium-card p-6 space-y-4 border-2 border-accent/50 hover:border-accent/80 transition-colors bg-accent/5">
              <h3 className="font-semibold text-foreground text-lg">Admin Sign in</h3>
              <p className="text-sm text-muted-foreground">
                Access the admin dashboard to manage certifications, reviews, and user data
              </p>
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Sign in
              </Button>
            </Card>

            {/* Admin - Forgot Password */}
            <div className="text-center">
              <Button
                onClick={() => setLocation("/forgot-password")}
                variant="ghost"
                className="text-accent hover:bg-accent/10"
              >
                Forgot your password?
              </Button>
            </div>

            {/* Admin Features */}
            <Card className="premium-card p-4 bg-accent/5 border-accent/20">
              <h4 className="font-semibold text-foreground mb-3 text-sm">Admin Features:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✅ Manage certifications</li>
                <li>✅ Approve/reject reviews</li>
                <li>✅ View user analytics</li>
                <li>✅ Edit certification details</li>
                <li>✅ Monitor platform activity</li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Global Features */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground text-center">Available to Everyone</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="premium-card p-4 text-center">
              <p className="font-medium text-foreground mb-1">Browse Certifications</p>
              <p className="text-xs text-muted-foreground">Explore all 10 AI certifications</p>
            </Card>
            <Card className="premium-card p-4 text-center">
              <p className="font-medium text-foreground mb-1">Take Quizzes</p>
              <p className="text-xs text-muted-foreground">Get personalized recommendations</p>
            </Card>
            <Card className="premium-card p-4 text-center">
              <p className="font-medium text-foreground mb-1">Compare Options</p>
              <p className="text-xs text-muted-foreground">Side-by-side comparison</p>
            </Card>
            <Card className="premium-card p-4 text-center">
              <p className="font-medium text-foreground mb-1">Download Guides</p>
              <p className="text-xs text-muted-foreground">Get text comparison guides</p>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground mt-12">
          <p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}
