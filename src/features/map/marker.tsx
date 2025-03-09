import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Property } from "@/db/schema";
import { cn } from "@/lib/utils";
import { HouseIcon, StarIcon } from "lucide-react";

type ContentProps = {
  clicked: boolean;
  property: Property;
};

const colorMap = {
  1: "text-red-500",
  2: "text-orange-500",
  3: "text-yellow-500",
  4: "text-green-500",
  5: "text-green-500",
} as const;

export function MarkerContent(props: ContentProps) {
  const { clicked, property } = props;

  const color = colorMap[property.rating as keyof typeof colorMap];

  return (
    <div className="relative">
      <div
        className={cn(
          "pointer-events-auto size-full rounded-md bg-white p-1",
          !clicked
            ? "transition-transform duration-100 hover:scale-135"
            : "scale-135",
        )}
      >
        <HouseIcon className={color} />
      </div>

      {clicked && (
        <Card className="-z-10 absolute top-4 left-4 w-64 scale-in">
          <CardHeader>
            <CardTitle className="text-sm">{property.name}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm">
            <Stars rating={property.rating} />
            <span className="text-right font-medium">{property.address}</span>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

type StarProps = {
  rating: number;
};

function Stars(props: StarProps) {
  const { rating } = props;

  return (
    <div className="flex items-center justify-end gap-1">
      {Array.from({ length: rating }).map((_, index) => (
        <StarIcon key={index} className="h-4 w-4 text-yellow-500" />
      ))}
    </div>
  );
}
