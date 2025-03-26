import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Property } from "@/db/schema";
import { PlaceholderImage } from "./placeholder-image";
import { Rating } from "./rating";

type Props = {
  open: boolean;
  onClose: () => void;
  property: Property | undefined;
};

export function PropertySheet(props: Props) {
  const { property, onClose, open } = props;

  if (!property) return <Sheet open={open} onOpenChange={onClose} />;

  const { name, address, rating } = property;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{name}</SheetTitle>
          <SheetDescription>{address}</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col items-end gap-2 px-4">
          <Rating rating={rating ?? 0} size="lg" />

          <PlaceholderImage randomNum={1} />

          <p className="text-muted-foreground text-sm">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>

          <PlaceholderImage randomNum={2} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
