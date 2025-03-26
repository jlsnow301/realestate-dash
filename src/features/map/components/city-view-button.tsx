import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Building2Icon, MapIcon } from "lucide-react";

type Props = {
  isCityView: boolean;
  onClick: () => void;
  disabled: boolean;
};

export function CityViewButton(props: Props) {
  const { onClick, isCityView, disabled } = props;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={cn(
              "absolute top-[6.4rem] left-2.5 cursor-pointer rounded-xs bg-gray-100 p-1.5 font-bold shadow-md outline-none",
              disabled && "opacity-50",
            )}
            onClick={onClick}
            disabled={disabled}
          >
            {!isCityView ? (
              <Building2Icon className="size-4 text-muted" />
            ) : (
              <MapIcon className="size-4 text-muted" />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>View {isCityView ? "state" : "cities"}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
