import { Switch, Route } from "wouter";
import { ThemeProvider } from "@/hooks/use-theme";
import Home from "@/pages/home";
import ResumePage from "@/pages/resume-page";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <ThemeProvider>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/resume" component={ResumePage} />
        <Route component={NotFound} />
      </Switch>
    </ThemeProvider>
  );
}

export default App;
