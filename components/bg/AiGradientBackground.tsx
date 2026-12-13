type AiGradientBackgroundProps = {
  className?: string;
};

export function AiGradientBackground({
  className = "",
}: AiGradientBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {/* Dark base */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(110deg,#170624_0%,#0b0618_42%,#05030d_100%)]
        "
      />

      {/* Subtle amber glow */}
      <div
        className="
          absolute -start-16 top-1/2
          h-64 w-64 -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,rgba(255,255,255,.08)_0%,rgba(182,139,76,.12)_20%,rgba(16,45,64,.1)_42%,transparent_70%)]
          blur-3xl
        "
      />

      {/* Bright data node */}
      <div
        className="
          absolute start-[9%] top-1/2
          h-2.5 w-2.5 -translate-y-1/2
          rounded-full bg-white/75
          shadow-[0_0_4px_1px_rgba(255,255,255,.55),0_0_12px_4px_rgba(167,139,250,.28),0_0_28px_10px_rgba(88,28,135,.18)]
        "
      />

      {/* Scattered data nodes */}
      <div
        className="
          absolute inset-0 opacity-70
          bg-[radial-gradient(circle_at_23%_24%,rgba(255,255,255,.95)_0_1px,transparent_2px),radial-gradient(circle_at_38%_72%,rgba(221,214,254,.9)_0_1px,transparent_2px),radial-gradient(circle_at_61%_30%,rgba(255,255,255,.8)_0_1px,transparent_2px),radial-gradient(circle_at_79%_68%,rgba(196,181,253,.85)_0_1px,transparent_2px),radial-gradient(circle_at_91%_22%,rgba(255,255,255,.8)_0_1px,transparent_2px)]
          drop-shadow-[0_0_4px_rgba(255,255,255,.75)]
        "
      />

      {/* Soft depth */}
      <div
        className="
          absolute inset-y-0 start-0 w-[48%]
          bg-[radial-gradient(ellipse_at_left,rgba(182,139,76,.18),transparent_68%)]
        "
      />
    </div>
  );
}