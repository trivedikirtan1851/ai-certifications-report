import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import SavedCertifications from "./pages/SavedCertifications";
import QuizImproved from "./pages/QuizImproved";
import AdminPanel from "./pages/AdminPanel";

import CompareAll from "./pages/CompareAll";
import Login from "./pages/Login";
import EmailVerification from "./pages/EmailVerification";
import ForgotPassword from "./pages/ForgotPassword";
import SocialLogin from "./pages/SocialLogin";
function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/saved"} component={SavedCertifications} />
      <Route path={"/quiz"} component={QuizImproved} />
      <Route path={"/admin"} component={AdminPanel} />
      <Route path={"/404"} component={NotFound} />
      <Route path={"/compare"} component={CompareAll} />
      <Route path={"login"} component={Login} />
      <Route path={"verify-email"} component={EmailVerification} />
      <Route path={"forgot-password"} component={ForgotPassword} />
      <Route path={"social-login"} component={SocialLogin} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
