import { useMemo } from "react";
import * as THREE from "three";
import type { GarmentKind, GarmentOptions } from "../types";
import { fabricNormal } from "./fabric";

type Pt = [number, number];

interface Part {
  geometry: THREE.BufferGeometry;
  shade: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  flat?: boolean;
}

/** Polygon with every corner softened by a small curve. */
function softShape(points: Pt[], radius = 0.1): THREE.Shape {
  const shape = new THREE.Shape();
  const n = points.length;
  const at = (i: number) => points[(i + n) % n]!;
  const toward = (from: Pt, to: Pt): Pt => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    const k = Math.min(radius, len / 2) / len;
    return [from[0] + dx * k, from[1] + dy * k];
  };
  for (let i = 0; i < n; i++) {
    const v = at(i);
    const a = toward(v, at(i - 1));
    const b = toward(v, at(i + 1));
    if (i === 0) shape.moveTo(a[0], a[1]);
    else shape.lineTo(a[0], a[1]);
    shape.quadraticCurveTo(v[0], v[1], b[0], b[1]);
  }
  shape.closePath();
  return shape;
}

/** `half` runs down the right side, from the top centre to the bottom centre. */
const symmetric = (half: Pt[]): Pt[] => [...half, ...half.slice(1, -1).reverse().map(([x, y]): Pt => [-x, y])];

const rect = (cx: number, cy: number, w: number, h: number): Pt[] => [
  [cx - w / 2, cy + h / 2],
  [cx + w / 2, cy + h / 2],
  [cx + w / 2, cy - h / 2],
  [cx - w / 2, cy - h / 2],
];

function slab(shape: THREE.Shape, depth = 0.22, bevel = 0.16): THREE.BufferGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.75,
    bevelOffset: -bevel * 0.5,
    bevelSegments: 8,
    curveSegments: 14,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

const FRONT = 0.27;

function neckBand(front: boolean): Part {
  const dip = front ? 0.74 : 1.02;
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.4, 1.17, 0), new THREE.Vector3(0, dip, 0), new THREE.Vector3(0.4, 1.17, 0));
  return { geometry: new THREE.TubeGeometry(curve, 24, 0.055, 10), shade: 0.88, position: [0, 0, front ? FRONT - 0.03 : -(FRONT - 0.03)] };
}

function pocket(cx: number, cy: number, w: number, h: number, shade = 0.9): Part {
  return { geometry: slab(softShape(rect(cx, cy, w, h), 0.06), 0.02, 0.04), shade, position: [0, 0, FRONT - 0.06] };
}

const hem = (width: number, y: number, back = false): Part => ({ geometry: slab(softShape(rect(0, y, width, 0.07), 0.025), 0.02, 0.035), shade: 0.92, position: [0, 0, back ? -(FRONT - 0.05) : FRONT - 0.05] });

const neckFill = (): Part => ({ geometry: slab(softShape(rect(0, 1.05, 0.95, 0.5), 0.06), 0.02, 0.04), shade: 0.82, position: [0, 0, -0.2] });

function build(kind: GarmentKind, options: GarmentOptions = {}): Part[] {
  if (kind === "tee") {
    const outline = symmetric([[0, 0.9], [0.4, 1.2], [1.0, 1.08], [1.64, 0.52], [1.4, 0.08], [0.88, 0.36], [0.86, -1.25], [0, -1.25]]);
    const parts: Part[] = [{ geometry: slab(softShape(outline, 0.12)), shade: 1 }, neckFill(), neckBand(true), neckBand(false)];
    parts.push(hem(1.5, -1.12), hem(1.5, -1.12, true));
    if (options.pocket) parts.push(pocket(0.48, 0.3, 0.4, 0.44));
    return parts;
  }

  if (kind === "longsleeve") {
    const outline = symmetric([[0, 0.9], [0.4, 1.2], [1.0, 1.08], [1.28, 0.9], [1.6, -0.74], [1.3, -0.84], [0.92, 0.3], [0.9, -1.25], [0, -1.25]]);
    return [{ geometry: slab(softShape(outline, 0.12)), shade: 1 }, neckFill(), neckBand(true), neckBand(false), hem(1.55, -1.17), hem(1.55, -1.17, true)];
  }

  if (kind === "shirt") {
    const outline = symmetric([[0, 1.0], [0.42, 1.22], [1.0, 1.08], [1.3, 0.9], [1.62, -0.78], [1.32, -0.88], [0.94, 0.3], [0.92, -1.3], [0, -1.3]]);
    const collarL = softShape([[-0.48, 1.22], [0.0, 0.56], [0.02, 1.12]], 0.05);
    const collarR = softShape([[0.48, 1.22], [0.0, 0.56], [-0.02, 1.12]], 0.05);
    const parts: Part[] = [
      { geometry: slab(softShape(outline, 0.12)), shade: 1 },
      neckFill(),
      { geometry: slab(collarL, 0.02, 0.05), shade: 1.06, position: [0, 0, FRONT - 0.05] },
      { geometry: slab(collarR, 0.02, 0.05), shade: 1.06, position: [0.0, 0, FRONT - 0.03] },
      { geometry: slab(softShape(rect(0, -0.32, 0.11, 1.78), 0.02), 0.02, 0.03), shade: 0.88, position: [0, 0, FRONT - 0.05] },
      { geometry: slab(softShape(rect(0, 1.04, 1.1, 0.12), 0.04), 0.1, 0.06), shade: 0.9, position: [0, 0, -(FRONT - 0.04)] },
    ];
    for (let i = 0; i < 6; i++) {
      parts.push({ geometry: new THREE.SphereGeometry(0.04, 12, 12), shade: 1.35, flat: true, position: [0, 0.4 - i * 0.3, FRONT + 0.03] });
    }
    if (options.pocket) parts.push(pocket(0.5, 0.25, 0.38, 0.42));
    return parts;
  }

  if (kind === "hoodie") {
    const outline = symmetric([[0, 1.04], [0.42, 1.2], [1.02, 1.08], [1.32, 0.9], [1.66, -0.74], [1.34, -0.86], [0.98, 0.3], [0.96, -1.22], [0, -1.22]]);
    const hoodPoints: Pt[] = Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      return [Math.cos(a) * 0.68, 1.3 + Math.sin(a) * 0.62] as Pt;
    });
    const parts: Part[] = [
      { geometry: slab(softShape(outline, 0.14), 0.3, 0.18), shade: 1 },
      neckFill(),
      { geometry: slab(softShape(hoodPoints, 0.05), 0.2, 0.14), shade: 0.96, position: [0, 0, -0.3] },
      { geometry: new THREE.TorusGeometry(0.34, 0.095, 14, 44), shade: 0.97, position: [0, 1.08, 0.36], rotation: [0, 0, 0] },
      { geometry: new THREE.CircleGeometry(0.3, 36), shade: 0.45, flat: true, position: [0, 1.08, 0.37] },
    ];
    parts.push(hem(1.6, -1.12, false), hem(1.6, -1.12, true));
    if (options.zip) {
      parts.push({ geometry: new THREE.BoxGeometry(0.05, 1.95, 0.03), shade: 0.55, flat: true, position: [0, 0.0, 0.44] });
      parts.push({ geometry: new THREE.BoxGeometry(0.1, 0.18, 0.05), shade: 1.5, flat: true, position: [0, 0.62, 0.45] });
    } else {
      parts.push({ geometry: slab(softShape([[-0.52, -0.42], [0.52, -0.42], [0.62, -0.98], [-0.62, -0.98]], 0.12), 0.02, 0.05), shade: 0.93, position: [0, 0, 0.3] });
      for (const x of [-0.16, 0.16]) {
        parts.push({ geometry: new THREE.CylinderGeometry(0.022, 0.022, 0.62, 8), shade: 1.5, flat: true, position: [x, 0.62, 0.45] });
      }
    }
    return parts;
  }

  const legs: Pt[] = [[-0.82, 1.15], [0.82, 1.15], [0.96, 0.2], [0.78, -1.85], [0.08, -1.85], [0.03, -0.3], [-0.03, -0.3], [-0.08, -1.85], [-0.78, -1.85], [-0.96, 0.2]];
  return [
    { geometry: slab(softShape(legs, 0.1), 0.24, 0.15), shade: 1 },
    { geometry: slab(softShape(rect(0, 1.08, 1.7, 0.2), 0.05), 0.28, 0.17), shade: 0.9, position: [0, 0, 0] },
    { geometry: new THREE.BoxGeometry(0.04, 1.0, 0.03), shade: 0.75, flat: true, position: [0.05, 0.55, FRONT + 0.0] },
    { geometry: new THREE.BoxGeometry(0.16, 0.05, 0.03), shade: 0.8, flat: true, position: [0.3, 0.88, FRONT + 0.0] },
  ];
}

/** Vertical offset that centres each garment, and where its floor shadow sits. */
export const placement: Record<GarmentKind, { y: number; floor: number }> = {
  tee: { y: 0, floor: -1.4 },
  longsleeve: { y: 0, floor: -1.4 },
  shirt: { y: 0, floor: -1.45 },
  hoodie: { y: -0.3, floor: -1.67 },
  trousers: { y: 0.35, floor: -1.65 },
};

export interface GarmentProps {
  kind: GarmentKind;
  color: string;
  options?: GarmentOptions;
}

export function Garment({ kind, color, options }: GarmentProps) {
  const optionKey = JSON.stringify(options ?? {});
  const parts = useMemo(() => build(kind, options), [kind, optionKey]);

  const materials = useMemo(() => {
    const base = new THREE.Color(color);
    const shades = new Map<string, THREE.Material>();
    const get = (shade: number, flat?: boolean) => {
      const key = `${shade}-${flat ? 1 : 0}`;
      let material = shades.get(key);
      if (!material) {
        const tint = base.clone().multiplyScalar(Math.min(shade, 1.6));
        material = flat
          ? new THREE.MeshStandardMaterial({ color: tint, roughness: 0.6 })
          : new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.95, sheen: 1, sheenRoughness: 0.5, sheenColor: tint.clone().lerp(new THREE.Color("#ffffff"), 0.4), normalMap: fabricNormal(), normalScale: new THREE.Vector2(0.9, 0.9) });
        shades.set(key, material);
      }
      return material;
    };
    return get;
  }, [color]);

  return (
    <group>
      {parts.map((part, i) => (
        <mesh key={`${kind}-${i}`} geometry={part.geometry} material={materials(part.shade, part.flat)} position={part.position} rotation={part.rotation} />
      ))}
    </group>
  );
}
