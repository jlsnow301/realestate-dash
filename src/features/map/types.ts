type Geometry = {
  type: string;
  coordinates: number[];
};

type StateProperty = {
  NAME: string;
  GEO_ID: string;
};

type CountyProperty = {
  JURISDICT_LABEL_NM: string;
};

export type Feature = {
  type: "Feature";
  /** There are more properties on this, expand as needed */
  properties: StateProperty | CountyProperty;
  geometry: Geometry;
};

export type FeatureClick = {
  event: Record<string, any>;
  anchor: [number, number] | undefined;
  payload: Feature;
};

export function isState(
  feature: Feature,
): feature is Feature & { properties: StateProperty } {
  return "NAME" in feature.properties;
}

export function isCounty(
  feature: Feature,
): feature is Feature & { properties: CountyProperty } {
  return "JURISDICT_LABEL_NM" in feature.properties;
}
