"use client";

import type { Property } from "@/db/schema";
import { cn } from "@/lib/utils";
import { GeoJson, Marker, Map as PigeonMap, ZoomControl } from "pigeon-maps";
import { useEffect, useState } from "react";
import { styleGeoJSON } from "./color-utils";
import { CityViewButton } from "./components/city-view-button";
import { PropertySheet } from "./components/property-sheet";
import { ResetButton } from "./components/reset-button";
import { ZoomLevel, mapCenter } from "./constants";

import { MarkerContent } from "./marker-content";
import { type Feature, type FeatureClick, isState } from "./types";

type Props = {
  properties: Property[];
};

export function MapView(props: Props) {
  const { properties = [] } = props;

  const [selected, setSelected] = useState<Property | undefined>();
  const [hovering, setHovering] = useState<Property["id"] | undefined>();

  const [mapData, setMapData] = useState<Record<string, any> | undefined>();
  const [isCityView, setIsCityView] = useState(false);

  const [center, setCenter] = useState(mapCenter.US);
  const [zoom, setZoom] = useState(ZoomLevel.National);

  const isStateView = zoom === ZoomLevel.State;
  function handleClick(feature: FeatureClick) {
    if (zoom === ZoomLevel.National) {
      handleClickWashington(feature);
    } else if (zoom === ZoomLevel.State) {
      handleClickDetail();
    }
  }

  function handleClickWashington(feature: FeatureClick) {
    if (
      isState(feature.payload) &&
      feature.payload.properties.NAME !== "Washington"
    )
      return;

    setZoom(ZoomLevel.State);
    setCenter(mapCenter.WA);
    setWashingtonView();
  }

  function handleClickDetail() {
    setZoom(ZoomLevel.City);
    setCenter(mapCenter.Seattle);
    setMapData(undefined);
  }

  function handleCityViewClick() {
    if (!isStateView) return;

    if (isCityView) {
      setIsCityView(false);
      setWashingtonView();
      return;
    }

    import("./data/city-data.json")
      .then((data) => {
        setMapData(data.default);
        setIsCityView(true);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function clearSelection() {
    // Hack.
    // Prevents wonky zoom outs and reselecting
    const timer = setTimeout(() => {
      setSelected(undefined);
    }, 100);
    return () => clearTimeout(timer);
  }

  function handleMarkerClick(property: Property) {
    if (property.id === selected?.id) {
      clearSelection();
    } else {
      setSelected(property);
    }
  }

  function resetToCenter() {
    setZoom(ZoomLevel.National);
    setCenter(mapCenter.US);

    import("./data/nation-data.json")
      .then((data) => setMapData(data.default))
      .catch((err) => {
        console.error(err);
      });
  }

  function setWashingtonView() {
    import("./data/state-data.json")
      .then((data) => setMapData(data.default))
      .catch((err) => {
        console.error(err);
      });
  }

  // We might not need this. I didn't want to constantly import on every render.
  // Does it work better than just importing at the top? I dunno!
  useEffect(() => {
    function getData() {
      import("./data/nation-data.json")
        .then((data) => setMapData(data.default))
        .catch((err) => {
          console.error(err);
        });
    }

    getData();
  }, []);

  return (
    <div className="relative size-full">
      <div
        className={cn(
          "size-full select-none transition-[width] duration-470",
          selected && "w-[calc(100%-24rem)]",
        )}
      >
        <PigeonMap center={center} zoom={zoom} maxZoom={ZoomLevel.National}>
          {mapData && (
            <GeoJson
              data={mapData}
              styleCallback={(feature: Feature) => styleGeoJSON(feature)}
              onClick={(feature: FeatureClick) => handleClick(feature)}
            />
          )}
          {!mapData &&
            zoom === ZoomLevel.Detail &&
            properties.map((spot) => {
              const thatsUs = spot.id === selected?.id;
              const showTooltip = !thatsUs && spot.id === hovering;

              return (
                <Marker
                  key={spot.id}
                  anchor={spot.coordinates}
                  height={30}
                  width={30}
                  onClick={handleMarkerClick.bind(null, spot)}
                  onMouseOver={setHovering.bind(null, spot.id)}
                  onMouseOut={setHovering.bind(null, undefined)}
                  className={cn(showTooltip && "z-10", thatsUs && "z-[51]")}
                >
                  <MarkerContent
                    clicked={thatsUs}
                    property={spot}
                    hovered={showTooltip}
                  />
                </Marker>
              );
            })}

          <ZoomControl />
          <ResetButton resetToCenter={resetToCenter} />
          <CityViewButton
            onClick={handleCityViewClick}
            isCityView={isCityView}
            disabled={!isStateView}
          />
          <PropertySheet
            property={selected}
            open={!!selected}
            onClose={clearSelection}
          />
        </PigeonMap>
      </div>
    </div>
  );
}
