import type { Category } from "../types";

const shapes: Record<Category, string> = {
  tees: "M70 40 L30 60 L18 105 L48 115 L55 95 V200 H145 V95 L152 115 L182 105 L170 60 L130 40 Q100 65 70 40Z",
  shirts: "M72 38 L38 52 L18 180 L45 186 L56 100 V204 H144 V100 L155 186 L182 180 L162 52 L128 38 L100 60Z",
  hoodies: "M74 52 Q70 16 100 16 Q130 16 126 52 L164 68 L184 178 L156 186 L144 112 V202 H56 V112 L44 186 L16 178 L36 68Z",
  trousers: "M60 24 H140 L156 210 H114 L100 84 L86 210 H44Z",
};

export function Garment({ category, color, label, className = "" }: { category: Category; color: string; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 225" role="img" aria-label={label} className={className}>
      <path d={shapes[category]} fill={color} stroke="#171717" strokeWidth="2" strokeLinejoin="round" />
      {category === "shirts" && <path d="M100 60 V204 M110 100 h24 v24 h-24z" fill="none" stroke="#171717" strokeWidth="1.5" />}
      {category === "hoodies" && <path d="M74 52 Q100 82 126 52 M72 150 H128 L138 182 H62Z" fill="none" stroke="#171717" strokeWidth="1.5" />}
    </svg>
  );
}
