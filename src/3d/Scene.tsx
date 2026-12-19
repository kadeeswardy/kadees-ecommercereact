import { useFrame } from "@react-three/fiber";
import { useRef, type MutableRefObject } from "react";
import type * as THREE from "three";
import type { GarmentKind, GarmentOptions, View } from "../types";
import { Garment, placement } from "./Garment";
import { Stage } from "./Stage";

export const viewOrder: View[] = ["front", "right", "back", "left"];
const QUARTER = Math.PI / 2;

export const viewAt = (angle: number): View => viewOrder[(((Math.round(angle / QUARTER) % 4) + 4) % 4)]!;

/** The nearest rotation, in turns of the garment, that shows a given view. */
export function targetFor(view: View, from: number): number {
  const wanted = viewOrder.indexOf(view) * QUARTER;
  return wanted + Math.round((from - wanted) / (QUARTER * 4)) * QUARTER * 4;
}

export interface Control {
  target: MutableRefObject<number>;
  spin: MutableRefObject<boolean>;
}

function Rig({ control, instant, onView, children }: { control: Control; instant: boolean; onView: (view: View) => void; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const current = useRef(0);
  const shown = useRef<View>("front");

  useFrame((_, delta) => {
    if (control.spin.current && !instant) control.target.current += delta * 0.7;
    current.current = instant ? control.target.current : current.current + (control.target.current - current.current) * (1 - Math.exp(-delta * 9));
    if (group.current) group.current.rotation.y = current.current;
    const view = viewAt(current.current);
    if (view !== shown.current) {
      shown.current = view;
      onView(view);
    }
  });

  return <group ref={group}>{children}</group>;
}

interface SceneProps {
  kind: GarmentKind;
  color: string;
  options?: GarmentOptions;
  control: Control;
  instant: boolean;
  onView: (view: View) => void;
  onReady: () => void;
}

export default function Scene({ kind, color, options, control, instant, onView, onReady }: SceneProps) {
  const place = placement[kind];
  return (
    <Stage floor={place.floor} onReady={onReady} className="!absolute inset-0">
      <group position={[0, place.y, 0]}>
        <Rig control={control} instant={instant} onView={onView}>
          <Garment kind={kind} color={color} options={options} />
        </Rig>
      </group>
    </Stage>
  );
}
