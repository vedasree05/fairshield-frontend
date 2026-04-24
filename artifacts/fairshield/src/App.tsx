import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import PortfolioPage from "@/pages/PortfolioPage";
import RiskAnalysisPage from "@/pages/RiskAnalysisPage";
import MdaPage from "@/pages/MdaPage";
import AlertsPage from "@/pages/AlertsPage";
import PeersPage from "@/pages/PeersPage";
import UploadPage from "@/pages/UploadPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={PortfolioPage} />
      <Route path="/risk/:ticker" component={RiskAnalysisPage} />
      <Route path="/mda/:ticker" component={MdaPage} />
      <Route path="/alerts" component={AlertsPage} />
      <Route path="/peers/:ticker" component={PeersPage} />
      <Route path="/upload" component={UploadPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
