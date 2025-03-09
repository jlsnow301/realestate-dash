"use client";

import type { Property } from "@/db/schema";
import { cn } from "@/lib/utils";
import { Marker, Map as PigeonMap, ZoomControl } from "pigeon-maps";
import { useState } from "react";
import { MarkerContent } from "./marker";

type Props = {
  properties: Property[];
};

export function MapView(props: Props) {
  const { properties } = props;
  const [selected, setSelected] = useState<Property | undefined>();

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

        return (
          <Marker
            key={spot.id}
            anchor={[spot.latitude, spot.longitude]}
            height={30}
            width={30}
            onClick={handleMarkerClick.bind(null, spot)}
            className={cn(thatsUs && "z-10")}
          >
            <MarkerContent clicked={thatsUs} property={spot} />
          </Marker>
        );
      })}
      <ZoomControl />
    </PigeonMap>
  );
}
