import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import MovieDetail from "@/pages/MovieDetail";
import Watch from "@/pages/Watch";
import Search from "@/pages/Search";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/search" component={Search} />
      <Route path="/movies/:slug" component={MovieDetail} />
      <Route path="/watch/:slug" component={Watch} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Extract base path correctly handling Vite's BASE_URL
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={base}>
        {/* Only wrap standard pages in AppLayout. Watch page can optionally be full screen but we keep header for navigation here except inside the watch component's own layout structure */}
        <Switch>
          <Route path="/watch/:slug">
            <Watch />
          </Route>
          <Route>
            <AppLayout>
              <Router />
            </AppLayout>
          </Route>
        </Switch>
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
