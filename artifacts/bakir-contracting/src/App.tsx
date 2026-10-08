import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { LegacyRouteFallback } from '@/components/LegacyRouteFallback';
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
import { StAlbertBathroomRenovation } from '@/pages/StAlbertBathroomRenovation';
import { SherwoodParkKitchenRenovations } from '@/pages/SherwoodParkKitchenRenovations';
import { StAlbertKitchenRenovations } from '@/pages/StAlbertKitchenRenovations';
import { KitchenRenovations } from '@/pages/services/KitchenRenovations';

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services/general-contracting" component={GeneralContracting} />
        <Route path="/services/kitchen-renovations" component={KitchenRenovations} />
        <Route path="/services/countertops-backsplashes" component={CountertopsBacksplashes} />
        <Route path="/services/bathroom-renovations" component={BathroomRenovations} />
        <Route path="/bathroom-renovations-sherwood-park" component={SherwoodParkBathroomRenovations} />
        <Route path="/bathroom-renovation-st-albert" component={StAlbertBathroomRenovation} />
        <Route path="/kitchen-renovations-sherwood-park" component={SherwoodParkKitchenRenovations} />
        <Route path="/kitchen-renovations-st-albert" component={StAlbertKitchenRenovations} />
        <Route path="/services/drywall-taping" component={DrywallTaping} />
        <Route path="/services/flooring-carpet" component={FlooringCarpet} />
        <Route path="/services/finishing-carpentry" component={FinishingCarpentry} />
        <Route path="/services/painting-coatings" component={PaintingCoatings} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route component={LegacyRouteFallback} />
      </Switch>
    </Layout>
  );
}

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath}>
        <Router />
      </WouterRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
