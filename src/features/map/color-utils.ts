import {
  stateScores,
  washingtonCityScores,
  washingtonCountyScores,
} from "./data/dummy";
import { type Feature, isCity, isCounty, isState } from "./types";

type StyleOptions = {
  fill: string;
  fillOpacity: number;
  r: number;
  stroke: string;
  strokeWidth: number;
};

const colorScale: readonly string[] = [
  "hsl(0, 100%, 50%)",
  "hsl(12, 100%, 50%)",
  "hsl(24, 100%, 50%)",
  "hsl(36, 100%, 50%)",
  "hsl(48, 100%, 50%)",
  "hsl(60, 100%, 50%)",
  "hsl(72, 100%, 50%)",
  "hsl(84, 100%, 50%)",
  "hsl(96, 100%, 50%)",
  "hsl(120, 100%, 50%)",
];

export function styleGeoJSON(feature: Feature): StyleOptions {
  let score = 0;
  if (isState(feature)) {
    score = stateScores[feature.properties.NAME];
  } else if (isCounty(feature)) {
    score = washingtonCountyScores[feature.properties.JURISDICT_LABEL_NM];
  } else if (isCity(feature)) {
    score = washingtonCityScores[feature.properties.CITY_DISSOLVE];
  }

  const baseColor = colorScale[score] ?? colorScale[0];

  return {
    fill: baseColor,
    strokeWidth: 2,
    stroke: baseColor.replace("50%", "40%"),
    fillOpacity: 0.5,
    r: 4,
  };
}
