"use client";

import type { Property } from "@/db/schema";
import { cn } from "@/lib/utils";
import { Marker, Map as PigeonMap, ZoomControl } from "pigeon-maps";
import { useState } from "react";
import { MarkerContent } from "./marker";
import { MarkerDialog } from "./marker-dialog";

type Props = {
  properties: Property[];
};

type MarkerId = Property["id"] | undefined;

export function MapView(props: Props) {
  const { properties } = props;

  const [selected, setSelected] = useState<Property | undefined>();
  const [hovering, setHovering] = useState<MarkerId>();

  function handleMarkerClick(property: Property) {
    if (selected?.id === property.id) {
      setSelected(undefined);
    } else {
      setSelected(property);
    }
  }

  return (
    <PigeonMap defaultCenter={[47.6062, -122.3321]} defaultZoom={12}>
      {properties.map((spot) => {
        const thatsUs = spot.id === selected?.id;
        const showTooltip = spot.id === hovering;

        return (
          <Marker
            key={spot.id}
            anchor={[spot.latitude, spot.longitude]}
            height={30}
            width={30}
            onClick={handleMarkerClick.bind(null, spot)}
            onMouseOver={() => setHovering(spot.id)}
            onMouseOut={() => setHovering(undefined)}
            className={cn(showTooltip && "z-10")}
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
      {selected && (
        <MarkerDialog
          property={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </PigeonMap>
  );
}
