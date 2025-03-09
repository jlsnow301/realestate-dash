"use client";

import { HouseIcon } from "lucide-react";
import { Marker, Map as PigeonMap, ZoomControl } from "pigeon-maps";
import type { Point } from "pigeon-maps";
import { useState } from "react";
import { seattleHouses } from "./coords";

export function MapView() {
  const [selected, setSelected] = useState<Point | undefined>();

  return (
    <PigeonMap defaultCenter={[47.6062, -122.3321]} defaultZoom={12}>
      {seattleHouses.map((house) => (
        <Marker
          key={house.toString()}
          anchor={house}
          height={30}
          width={30}
          onClick={() => console.log("clicked")}
        >
          <div className="pointer-events-auto size-full rounded-md bg-white p-1 transition-transform duration-100 hover:scale-135">
            <HouseIcon className="text-green-500" />
          </div>
        </Marker>
      ))}
      <ZoomControl />
    </PigeonMap>
  );
}
