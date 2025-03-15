import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { getDummyAssets } from "@/features/assets/get-assets";
import type { PropsWithChildren } from "react";

export default async function AssetsPage() {
  const assets = await getDummyAssets();

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-hidden p-4">
      <h1 className="mt-4 mb-12 font-bold text-xl">Assets</h1>
      <div className="flex w-2/3 flex-col gap-8">
        <AssetCard>
          <CardHeader>
            <CardTitle className="text-xl">ADU / DADU</CardTitle>
          </CardHeader>
        </AssetCard>

        <AssetCard>
          <CardHeader className="text-xl">Rentals</CardHeader>
        </AssetCard>

        <AssetCard>
          <CardHeader>
            <CardTitle className="text-xl">Remodels</CardTitle>
          </CardHeader>
        </AssetCard>
      </div>
    </div>
  );
}

function AssetCard(props: PropsWithChildren) {
  const { children } = props;

  return (
    <Card className="h-24 transition-all duration-500 hover:border-violet-500">
      {children}
    </Card>
  );
}
