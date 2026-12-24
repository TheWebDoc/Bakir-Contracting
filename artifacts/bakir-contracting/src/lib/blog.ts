import seoHubPosts from "@/content/seo-hub-posts.json";
import postsData from "@/content/blog-posts.json";
import { august2026StAlbertRenovationGuide } from "@/content/august-2026-st-albert-renovation-guide";
import { edmontonHomeRenovationsGuide } from "@/content/edmonton-home-renovations-guide";
import { bathroomRenovationSherwoodParkGuide } from "@/content/bathroom-renovation-sherwood-park-guide";
import { kitchenRenovationsEdmontonGuide } from "@/content/kitchen-renovations-edmonton-guide";
import { bathroomRenovationsEdmontonPlanningCostGuide } from "@/content/bathroom-renovations-edmonton-planning-cost-guide";
import { bathroomContractorGuideRefresh } from "@/content/bathroom-contractor-guide-refresh";
import { customTileShowersSherwoodPark } from "@/content/custom-tile-showers-sherwood-park";
import { kitchenRenovationCostEdmonton } from "@/content/kitchen-renovation-cost-edmonton";
import { whatToExpectBathroomRenovationEdmonton } from "@/content/what-to-expect-bathroom-renovation-edmonton";
import { countertopsBacksplashesGuideEdmonton } from "@/content/countertops-backsplashes-guide-edmonton";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  category: string;
  categories: string[];
  hero: string | null;
  excerpt: string;
  seoTitle?: string;
  metaDescription?: string;
  body: string;
}

const IMG_BASE = `${import.meta.env.BASE_URL}blog-images`;

export function resolveImg(path: string | null): string | undefined {
  if (!path) return undefined;
  return path.replace("__BLOG_IMG__", IMG_BASE);
}

export const blogPosts: BlogPost[] = [
  ...(seoHubPosts as BlogPost[]),
  kitchenRenovationCostEdmonton,
  whatToExpectBathroomRenovationEdmonton,
  countertopsBacksplashesGuideEdmonton,
  customTileShowersSherwoodPark,
  bathroomRenovationsEdmontonPlanningCostGuide,
  kitchenRenovationsEdmontonGuide,
  bathroomRenovationSherwoodParkGuide,
  edmontonHomeRenovationsGuide,
  august2026StAlbertRenovationGuide,
  ...(postsData as BlogPost[]),
].map((p) => ({
  ...p,
  ...(p.slug === bathroomContractorGuideRefresh.slug ? bathroomContractorGuideRefresh : {}),
  body: (p.slug === bathroomContractorGuideRefresh.slug ? bathroomContractorGuideRefresh.body : p.body)
    .split("__BLOG_IMG__").join(IMG_BASE),
}));

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
