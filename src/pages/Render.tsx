import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { Garment, placement } from "../3d/Garment";
import { Stage } from "../3d/Stage";
import { products } from "../data/products";
import type { GarmentKind } from "../types";

/** Used by scripts/render.mjs to make the card images. Not linked from the site. */
export function Render() {
  const [params] = useSearchParams();
  const kind = (params.get("kind") ?? "tee") as GarmentKind;
  const color = `#${params.get("color") ?? "f2efe8"}`;
  const rotation = Number(params.get("angle") ?? 0);
  const options = { pocket: params.has("pocket"), zip: params.has("zip") };
  const place = placement[kind];

  useEffect(() => {
    document.body.style.background = "transparent";
    (window as unknown as { __products: unknown }).__products = products;
    const timer = setTimeout(() => ((window as unknown as { __ready: boolean }).__ready = true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ width: 600, height: 750 }}>
      <meta name="robots" content="noindex" />
      <Stage floor={place.floor}>
        <group position={[0, place.y, 0]}>
          <group rotation={[0, (rotation * Math.PI) / 180, 0]}>
            <Garment kind={kind} color={color} options={options} />
          </group>
        </group>
      </Stage>
    </div>
  );
}
