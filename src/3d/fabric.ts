import * as THREE from "three";

let cached: THREE.Texture | null = null;

/** A tileable normal map: a fine weave plus soft, elongated creases. */
export function fabricNormal(): THREE.Texture {
  if (cached) return cached;
  const size = 512;
  const height = new Float32Array(size * size);
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const creases = Array.from({ length: 18 }, () => ({ x: random() * size, y: random() * size, angle: random() * Math.PI, width: 10 + random() * 22, length: 60 + random() * 120, amp: 0.5 + random() * 0.9 }));
  const wrap = (d: number) => ((d + size / 2) % size + size) % size - size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let v = Math.sin((x * Math.PI * 2) / 8) * Math.sin((y * Math.PI * 2) / 8) * 0.015;
      for (const c of creases) {
        const dx = wrap(x - c.x);
        const dy = wrap(y - c.y);
        const across = dx * Math.cos(c.angle) + dy * Math.sin(c.angle);
        const along = -dx * Math.sin(c.angle) + dy * Math.cos(c.angle);
        v += c.amp * Math.exp(-(across * across) / (c.width * c.width)) * Math.exp(-(along * along) / (c.length * c.length));
      }
      height[y * size + x] = v;
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(size, size);
  const at = (x: number, y: number) => height[((y + size) % size) * size + ((x + size) % size)]!;
  const strength = 5;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (at(x - 1, y) - at(x + 1, y)) * strength;
      const ny = (at(x, y + 1) - at(x, y - 1)) * strength;
      const len = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      image.data[i] = ((nx / len) * 0.5 + 0.5) * 255;
      image.data[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      image.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(0.4, 0.4);
  texture.anisotropy = 4;
  cached = texture;
  return texture;
}
