"use client";

import type { Property } from "@/db/schema";
import { cn } from "@/lib/utils";
import { LocateIcon } from "lucide-react";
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
    <div className="relative size-full">
      <div
        className={cn(
          "size-full select-none transition-[width] duration-470",
          selected && "w-[calc(100%-24rem)]",
        )}
      >
        <PigeonMap
          center={selected ? selected.coordinates : center}
          zoom={selected ? selectedZoom : defaultZoom}
          minZoom={defaultZoom}
          onBoundsChanged={({ center }) => {
            setCenter(center);
          }}
        >
          {properties.map((spot) => {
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
          <PropertySheet
            property={selected}
            open={!!selected}
            onClose={clearSelection}
          />
        </PigeonMap>
        <button
          type="button"
          className="absolute top-[4.4rem] left-2.5 cursor-pointer rounded-xs bg-gray-100 p-1.5 font-bold shadow-md outline-none"
          onClick={resetToCenter}
        >
          <LocateIcon className="size-4 text-muted" />
        </button>
      </div>
    </div>
  );
}
