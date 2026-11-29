import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router as WouterRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Autobiography from "./pages/Autobiography";
import AutobiographyFr from "./pages/AutobiographyFr";
import About from "./pages/About";
import Election2025 from "./pages/Election2025";
import RenewalReport from "./pages/RenewalReport";
import Issues from "./pages/Issues";
import GetInvolved from "./pages/GetInvolved";
import IssueDetail from "./pages/IssueDetail";
import AfterElection from "./pages/AfterElection";
import BillC39 from "./pages/BillC39";
import ResourcesForHelp from "./pages/ResourcesForHelp";
import SkipLink from "./components/SkipLink";

import { isFrench, routePrefix } from "@/lib/locale";

function SiteRoutes() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/about"} component={About} />
      <Route path={"/autobiography"} component={isFrench ? AutobiographyFr : Autobiography} />
      <Route path={"/autobiography-fr"} component={AutobiographyFr} />
      <Route path={"/election-2025"} component={Election2025} />
      <Route path={"/renewal-report"} component={RenewalReport} />
      <Route path={"/issues"} component={Issues} />
      <Route path={"/get-involved"} component={GetInvolved} />
      <Route path={"/after-the-election"} component={AfterElection} />
      <Route path={"/bill-c-39"} component={BillC39} />
      <Route path={"/resources-for-help"} component={ResourcesForHelp} />
      <Route path={"/issues/:slug"} component={IssueDetail} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <SkipLink />
          <Toaster />
          <WouterRouter base={routePrefix}>
            <SiteRoutes />
          </WouterRouter>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

