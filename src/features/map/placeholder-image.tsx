"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

type Props = {
  randomNum: number;
};

export function PlaceholderImage(props: Props) {
  const { randomNum } = props;
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative aspect-video w-full">
      {isLoading && <Skeleton className="absolute inset-0" />}
      <Image
        src={`https://picsum.photos/384/216?random=${randomNum}`}
        alt="Property exterior"
        fill
        className={cn(
          "rounded-lg object-cover transition-opacity duration-300",
          isLoading ? "opacity-0" : "opacity-100",
        )}
        onLoadingComplete={() => setIsLoading(false)}
      />
    </div>
  );
}
