"use client";

import { GeoJson, Map as PigeonMap, ZoomControl } from "pigeon-maps";
import { useEffect, useState } from "react";
import { styleGeoJSON } from "./color-utils";
import { nationCenter, nationZoom, stateCenter, stateZoom } from "./constants";
import { ResetButton } from "./reset-button";
import { type Feature, type FeatureClick, isState } from "./types";

export function NationView() {
  const [mapData, setMapData] = useState<Record<string, any>>();

  const [center, setCenter] = useState(nationCenter);
  const [zoom, setZoom] = useState(nationZoom);

  function handleClickWashington(feature: FeatureClick) {
    if (
      isState(feature.payload) &&
      feature.payload.properties.NAME !== "Washington"
    )
      return;

    setZoom(stateZoom);
    setCenter(stateCenter);

    import("./data/state-data.json")
      .then((data) => setMapData(data.default))
      .catch((err) => {
        console.error(err);
      });
  }

  function resetToCenter() {
    setZoom(nationZoom);
    setCenter(nationCenter);

    import("./data/nation-data.json")
      .then((data) => setMapData(data.default))
      .catch((err) => {
        console.error(err);
      });
  }

  // We might not need this. I didn't want to constantly import on every render.
  // Does it work better than just importing at the top? I dunno!
  useEffect(() => {
    async function getData() {
      import("./data/nation-data.json")
        .then((data) => setMapData(data.default))
        .catch((err) => {
          console.error(err);
        });
    }

    getData();
  }, []);

  return (
    <PigeonMap center={center} zoom={zoom} maxZoom={nationZoom}>
      {mapData && (
        <GeoJson
          data={mapData}
          styleCallback={(feature: Feature) => styleGeoJSON(feature)}
          onClick={(feature: FeatureClick) => handleClickWashington(feature)}
        />
      )}
      <ZoomControl />
      <ResetButton resetToCenter={resetToCenter} />
    </PigeonMap>
  );
}
