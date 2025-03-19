import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Column, ColumnDef, Row } from "@tanstack/react-table";
import { ArrowDownIcon } from "lucide-react";
import { ArrowUpIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { type Asset, useOptions } from "./dummy";

export const columns: ColumnDef<Asset>[] = [
  {
    header: ({ column }) => <SortHeader column={column} label="Name" />,
    accessorKey: "name",
  },
  {
    header: "Address",
    accessorKey: "address",
    cell: ({ row }) => (
      <div className="text-muted-foreground">{row.original.address}</div>
    ),
  },
  {
    header: ({ column }) => (
      <div className="flex justify-end">
        <SortHeader column={column} label="Price" />
      </div>
    ),
    accessorKey: "price",
    cell: ({ row }) => {
      const price = row.original.price;

      return <div className="text-right">{price}</div>;
    },
  },
  {
    accessorKey: "use",
    header: ({ column }) => (
      <div className="flex justify-center">
        <SortHeader column={column} label="Use" />
      </div>
    ),
    cell: SelectCell,
  },
  {
    header: () => <div className="text-center">Actions</div>,
    accessorKey: "actions",
    cell: ({ row }) => {
      const asset = row.original;

      return (
        <Link href={`/assets/${asset.id}`} className="flex justify-center">
          <Button variant="outline">View</Button>
        </Link>
      );
    },
  },
];

type SelectCellProps = {
  row: Row<Asset>;
};

function SelectCell(props: SelectCellProps) {
  const { row } = props;

  return (
    <Select defaultValue={row.original.use}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a use" />
      </SelectTrigger>
      <SelectContent>
        {useOptions.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

type SortHeaderProps = {
  column: Column<Asset>;
  label: string;
};

function SortHeader(props: SortHeaderProps) {
  const { column, label } = props;

  let arrowContent: ReactNode;
  if (column.getIsSorted() === "asc") {
    arrowContent = <ArrowUpIcon className="ml-2 h-4 w-4" />;
  } else if (column.getIsSorted() === "desc") {
    arrowContent = <ArrowDownIcon className="ml-2 h-4 w-4" />;
  }

  return (
    <Button
      variant="ghost"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {label}
      {arrowContent}
    </Button>
  );
}
