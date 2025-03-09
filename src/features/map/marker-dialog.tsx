import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Property } from "@/db/schema";

type Props = {
  property: Property;
  onClose: () => void;
};

export function MarkerDialog(props: Props) {
  const { property, onClose } = props;

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{property.name}</DialogTitle>
        </DialogHeader>
        <DialogDescription>{property.address}</DialogDescription>
        <DialogFooter>
          <Button variant="outline">Go to details</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
