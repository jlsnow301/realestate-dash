import { getProperties } from "@/features/map/get-properties";
import { MapView } from "@/features/map/map-view";

export default async function MapPage() {
  const properties = await getProperties();

  return <MapView properties={properties} />;
}
