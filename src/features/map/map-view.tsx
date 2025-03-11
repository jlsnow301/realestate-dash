"use client";

import type { Property } from "@/db/schema";
import { cn } from "@/lib/utils";
import { Marker, Map as PigeonMap, ZoomControl } from "pigeon-maps";
import { useState } from "react";
import { defaultZoom, seattleCenter, selectedZoom } from "./constants";
import { MarkerContent } from "./marker-content";
import { PropertySheet } from "./property-sheet";

type Props = {
  properties: Property[];
};

export function MapView(props: Props) {
  const { properties } = props;

  const [selected, setSelected] = useState<Property | undefined>();
  const [hovering, setHovering] = useState<Property["id"] | undefined>();
  const [center, setCenter] = useState<[number, number]>(seattleCenter);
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
    setCenter(seattleCenter);
  }

  return (
    <div
      className={cn(
        "size-full transition-[width] duration-470",
        selected && "w-[calc(100%-24rem)]",
      )}
    >
      <PigeonMap
        center={selected ? [selected.latitude, selected.longitude] : center}
        zoom={selected ? selectedZoom : defaultZoom}
        minZoom={defaultZoom}
        onBoundsChanged={({ center, zoom }) => {
          setCenter(center);
        }}
      >
        <div className="flex justify-center">
          <button
            type="button"
            className="cursor-pointer rounded-2xl bg-red-50 p-3 font-bold"
            onClick={resetToCenter}
          >
            Home
          </button>
        </div>
        {properties.map((spot) => {
          const thatsUs = spot.id === selected?.id;
          const showTooltip = !thatsUs && spot.id === hovering;

          return (
            <Marker
              key={spot.id}
              anchor={[spot.latitude, spot.longitude]}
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
        <PropertySheet
          property={selected}
          open={!!selected}
          onClose={clearSelection}
        />
      </PigeonMap>
    </div>
  );
}
