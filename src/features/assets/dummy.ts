export const useOptions = ["ADU", "RENTAL", "REMODEL", "N/A"] as const;

// These are for real estate properties
export type Asset = {
  id: string;
  name: string;
  address: string;
  price: number;
  coordinates: [number, number];
  use: (typeof useOptions)[number] | undefined;
};

export const dummyAssets: Asset[] = [
  {
    id: "sea-001",
    name: "Modern Downtown Condo",
    address: "1000 4th Ave, Seattle, WA 98104",
    price: 750000,
    coordinates: [47.6082, -122.3315], // Downtown Seattle
    use: undefined,
  },
  {
    id: "sea-002",
    name: "Queen Anne Victorian",
    address: "2145 8th Ave N, Seattle, WA 98109",
    price: 1250000,
    coordinates: [47.6191, -122.3519], // Queen Anne neighborhood
    use: "ADU",
  },
  {
    id: "sea-003",
    name: "Capitol Hill Townhouse",
    address: "1414 E Pine St, Seattle, WA 98122",
    price: 895000,
    coordinates: [47.6155, -122.3142], // Capitol Hill area
    use: undefined,
  },
  {
    id: "sea-004",
    name: "Ballard Craftsman",
    address: "2034 NW Market St, Seattle, WA 98107",
    price: 975000,
    coordinates: [47.6687, -122.3842], // Ballard neighborhood
    use: undefined,
  },
  {
    id: "sea-005",
    name: "South Lake Union Penthouse",
    address: "1000 Dexter Ave N, Seattle, WA 98109",
    price: 1850000,
    coordinates: [47.6205, -122.3393], // South Lake Union
    use: undefined,
  },
];
