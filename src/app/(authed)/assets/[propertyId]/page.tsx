import type { Property } from "@/db/schema";
import type { RouteParams } from "@/lib/params";

type Props = {
  propertyId: Property["id"];
};

export default async function InspectAssetPage(props: RouteParams<Props>) {
  const propertyId = (await props.params)?.propertyId ?? "";
  if (!propertyId) {
    throw new Error("Property ID is required");
  }

  return <div className="flex flex-1 p-4">InspectAssetPage</div>;
}
