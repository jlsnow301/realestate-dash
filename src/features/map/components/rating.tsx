import { cn } from "@/lib/utils";
import { StarIcon } from "lucide-react";

type Props = {
  rating: number;
  size?: "md" | "lg";
};

const sizeMap = {
  md: "h-4 w-4",
  lg: "h-6 w-6",
} as const;

export function Rating(props: Props) {
  const { rating, size = "md" } = props;

  return (
    <div className="flex items-center justify-end gap-1">
      {Array.from({ length: rating }).map((_, index) => (
        <StarIcon
          key={index}
          className={cn("text-yellow-500", sizeMap[size])}
        />
      ))}
    </div>
  );
}
