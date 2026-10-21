import { BathroomLocationPage } from "@/components/BathroomLocationPage";
import content from "@/content/edmonton-bathroom-renovation.md?raw";

export function BathroomRenovations() {
  return (
    <BathroomLocationPage
      city="Edmonton"
      heading="Bathroom Renovation Edmonton"
      title="Bathroom Renovations in Edmonton | Bakir Contracting"
      description="Plan your bathroom renovation in Edmonton with Bakir Contracting. Explore showers, vanities, tile, storage, and practical layouts. Request a free estimate."
      path="/services/bathroom-renovations"
      content={content}
      kitchenPath="/services/kitchen-renovations"
    />
  );
}
