import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Property } from "@/db/schema";

type Props = {
  open: boolean;
  onClose: () => void;
  property: Property | undefined;
};

export function PropertySheet(props: Props) {
  const { property, onClose, open } = props;

  if (!property) return <Sheet open={open} onOpenChange={onClose} />;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{property.name}</SheetTitle>
          <SheetDescription>{property.address}</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}
