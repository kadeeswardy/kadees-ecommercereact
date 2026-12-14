import { findLine, formatMoney } from "../lib/order";
import { useStore } from "../store";
import { Garment } from "./Garment";
import { Stamp } from "./ui";

export function BagLines() {
  const { lines, currency, setQuantity } = useStore();
  return (
    <ul className="divide-y-2 divide-ink">
      {lines.map((line) => {
        const found = findLine(line);
        if (!found) return null;
        const { product, color } = found;
        return (
          <li key={`${line.productId}-${line.color}-${line.size}`} className="flex gap-3 py-4">
            <div className="h-24 w-20 shrink-0 bg-cobalt p-1">
              <Garment category={product.category} color={color.hex} label={product.name} className="h-full w-full" />
            </div>
            <div className="flex-1">
              <p className="font-bold">{product.name}</p>
              <p className="text-sm">{color.name} · {formatMoney(product.price[currency], currency)}</p>
              <Stamp>{line.size} / {product.material}</Stamp>
              <div className="mt-2 flex items-center gap-2">
                <button className="size-11 border-2 border-ink" aria-label={`Less ${product.name}`} onClick={() => setQuantity(line, line.quantity - 1)}>−</button>
                <span aria-live="polite" className="w-6 text-center">{line.quantity}</span>
                <button className="size-11 border-2 border-ink disabled:opacity-40" aria-label={`More ${product.name}`} disabled={line.quantity >= product.stock[line.size]} onClick={() => setQuantity(line, line.quantity + 1)}>+</button>
                <button className="ml-auto min-h-11 text-sm underline" onClick={() => setQuantity(line, 0)}>Remove</button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
