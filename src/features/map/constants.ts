// 24rem
export const sheetSize = 384;

export enum ZoomLevel {
  National = 5,
  State = 7.5,
  City = 12,
  Detail = 16,
}

export const mapCenter: Record<string, [number, number]> = {
  US: [39.7684, -101.9849],
  WA: [47.4, -121.0],
  Seattle: [47.6062, -122.3321],
};
