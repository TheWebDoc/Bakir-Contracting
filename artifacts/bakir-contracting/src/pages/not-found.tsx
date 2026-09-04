import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { setPageMetadata } from "@/lib/seo";

export default function NotFound() {
  useEffect(() => {
    setPageMetadata({
      title: "Page Not Found | Bakir Contracting",
      description: "The page you requested could not be found.",
      path: "/404",
      noindex: true,
    });
  }, []);

  return (
    <Layout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-8xl font-display font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-display font-semibold text-foreground mb-6">Page Not Found</h2>
        <p className="text-muted-foreground max-w-md mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Button asChild size="lg">
          <Link href="/">Return to Homepage</Link>
        </Button>
      </div>
    </Layout>
  );
}
