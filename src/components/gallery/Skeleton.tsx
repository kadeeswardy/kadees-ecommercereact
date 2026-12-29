/** Warm stone placeholder with a slow shimmer, shown until the image has loaded. */
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 bg-[linear-gradient(100deg,#E8E4DC_30%,#F4F1EB_50%,#E8E4DC_70%)] bg-[length:200%_100%] animate-[shimmer_1.6s_linear_infinite] motion-reduce:animate-none ${className}`}
    />
  );
}
