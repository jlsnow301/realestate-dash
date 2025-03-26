import { LocateIcon } from "lucide-react";

type Props = {
  resetToCenter: () => void;
};

export function ResetButton(props: Props) {
  const { resetToCenter } = props;

  return (
    <button
      type="button"
      className="absolute top-[4.4rem] left-2.5 cursor-pointer rounded-xs bg-gray-100 p-1.5 font-bold shadow-md outline-none"
      onClick={resetToCenter}
    >
      <LocateIcon className="size-4 text-muted" />
    </button>
  );
}
