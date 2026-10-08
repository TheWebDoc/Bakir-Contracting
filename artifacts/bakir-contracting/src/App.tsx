import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import NotFound from '@/pages/not-found';
import { Home } from '@/pages/Home';
import { Layout } from '@/components/Layout';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { GeneralContracting } from '@/pages/services/GeneralContracting';
import { CountertopsBacksplashes } from '@/pages/services/CountertopsBacksplashes';
import { BathroomRenovations } from '@/pages/services/BathroomRenovations';
import { DrywallTaping } from '@/pages/services/DrywallTaping';
import { FlooringCarpet } from '@/pages/services/FlooringCarpet';
import { FinishingCarpentry } from '@/pages/services/FinishingCarpentry';
import { PaintingCoatings } from '@/pages/services/PaintingCoatings';
import { Gallery } from '@/pages/Gallery';
import { Contact } from '@/pages/Contact';
import { Blog } from '@/pages/Blog';
import { BlogPost } from '@/pages/BlogPost';
import { SherwoodParkBathroomRenovations } from '@/pages/SherwoodParkBathroomRenovations';

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services/general-contracting" component={GeneralContracting} />
        <Route path="/services/countertops-backsplashes" component={CountertopsBacksplashes} />
        <Route path="/services/bathroom-renovations" component={BathroomRenovations} />
        <Route path="/bathroom-renovations-sherwood-park" component={SherwoodParkBathroomRenovations} />
        <Route path="/services/drywall-taping" component={DrywallTaping} />
        <Route path="/services/flooring-carpet" component={FlooringCarpet} />
        <Route path="/services/finishing-carpentry" component={FinishingCarpentry} />
        <Route path="/services/painting-coatings" component={PaintingCoatings} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
