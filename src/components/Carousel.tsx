import { Children, useRef, type ReactNode } from "react";

/** Swipeable on touch (native scroll snap), with arrow buttons on larger screens. */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <ul ref={track} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] md:-mx-10 md:gap-6 md:px-10 [&::-webkit-scrollbar]:hidden">
        {Children.map(children, (child) => (
          <li className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[27%]">{child}</li>
        ))}
      </ul>
      <div className="mt-4 hidden justify-end gap-2 md:flex">
        <button onClick={() => scroll(-1)} aria-label="Previous" className="size-11 border border-ink transition-colors hover:bg-ink hover:text-paper">←</button>
        <button onClick={() => scroll(1)} aria-label="Next" className="size-11 border border-ink transition-colors hover:bg-ink hover:text-paper">→</button>
      </div>
    </div>
  );
}
