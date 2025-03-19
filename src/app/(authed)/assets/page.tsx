import { Card, CardContent } from "@/components/ui/card";
import { AssetTable } from "@/features/assets/asset-table";
import { getDummyAssets } from "@/features/assets/get-assets";

export default async function AssetsPage() {
  const assets = await getDummyAssets();

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-hidden p-4">
      <h1 className="mt-4 mb-12 font-bold text-xl">Assets</h1>
      <div className="flex flex-1 justify-center overflow-hidden">
        <Card className="h-full w-3/4">
          <CardContent className="overflow-y-auto">
            <AssetTable assets={assets} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
