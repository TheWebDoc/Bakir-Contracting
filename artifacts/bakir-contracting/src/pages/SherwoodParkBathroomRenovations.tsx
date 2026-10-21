import { BathroomLocationPage } from "@/components/BathroomLocationPage";
import content from "@/content/sherwood-park-bathroom-renovation.md?raw";

export function SherwoodParkBathroomRenovations() {
  return (
    <BathroomLocationPage
      city="Sherwood Park"
      heading="Bathroom Renovation Contractor in Sherwood Park"
      title="Bathroom Renovation Sherwood Park | Bakir Contracting"
      description="Plan a bathroom renovation in Sherwood Park with Bakir Contracting. Explore showers, vanities, tile, storage, and finishing. Request your free project estimate."
      path="/bathroom-renovations-sherwood-park"
      content={content}
      kitchenPath="/kitchen-renovations-sherwood-park"
    />
  );
}
