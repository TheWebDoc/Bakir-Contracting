import { BathroomLocationPage } from "@/components/BathroomLocationPage";
import content from "@/content/st-albert-bathroom-renovation.md?raw";

export function StAlbertBathroomRenovation() {
  return (
    <BathroomLocationPage
      city="St. Albert"
      heading="Bathroom Remodelers in St. Albert"
      title="Bathroom Remodelers St. Albert | Bakir Contracting"
      description="Bathroom remodelers in St. Albert for ensuite, family bathroom, shower, vanity, and tile upgrades. Plan your project with Bakir Contracting. Get a free estimate."
      path="/bathroom-renovation-st-albert"
      content={content}
      kitchenPath="/kitchen-renovations-st-albert"
    />
  );
}
