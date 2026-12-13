import { Icon } from "@/components/icons";

const heroCallouts = [
  {
    ar: "بيانات عالية الجودة",
    en: "High-Quality Data",
    icon: "tokens",
    side: "left",
    position: "left-[48%] top-[26%]",
  },
  {
    ar: "أصلي وقابل للتتبع",
    en: "Provenance & Traceable",
    icon: "search",
    side: "left",
    position: "left-[46%] top-[48%]",
  },
  {
    ar: "ترخيص موثوق",
    en: "Licensed Content",
    icon: "shield",
    side: "right",
    position: "right-[4%] top-[25%]",
  },
  {
    ar: "قابل للتوسع",
    en: "Scalable Infrastructure",
    icon: "partners",
    side: "right",
    position: "right-[4%] top-[44%]",
  },
  {
    ar: "متوافق وأخلاقي",
    en: "Compliant & Ethical",
    icon: "rights",
    side: "right",
    position: "right-[4%] top-[63%]",
  },
] as const;

function HeroCallouts() {
  return (
    <>
      {/* Large-screen labels around the cube */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-[6]
          hidden 2xl:block
        "
      >
        {heroCallouts.map((item) => {
          const isLeft = item.side === "left";

          return (
            <div
              key={item.en}
              className={`
                absolute flex items-center gap-3
                ${item.position}
                ${isLeft ? "-translate-x-full" : ""}
              `}
            >
              {!isLeft && (
                <div
                  className="
                    flex w-16 items-center
                    xl:w-20
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(196,181,253,.9)]" />

                  <span
                    className="
                      h-px flex-1
                      bg-linear-to-r
                      from-amber-300/80
                      to-amber-400/10
                    "
                  />
                </div>
              )}

              <div
                className={`
                  flex items-center gap-3
                  ${isLeft ? "text-end" : "text-start"}
                `}
              >
                {isLeft && (
                  <div>
                    <p
                      dir="rtl"
                      className="
                        whitespace-nowrap
                        text-sm font-semibold
                        text-white/95
                      "
                    >
                      {item.ar}
                    </p>

                    <p
                      dir="ltr"
                      className="
                        mt-1 whitespace-nowrap
                        text-xs text-amber-100/70
                      "
                    >
                      {item.en}
                    </p>
                  </div>
                )}

                <span
                  className="
                    grid h-10 w-10 shrink-0 place-items-center
                    rounded-xl border border-amber-300/30
                    bg-amber-400/10
                    text-amber-200
                    shadow-[0_0_24px_rgba(139,92,246,.18)]
                    backdrop-blur-sm
                  "
                >
                  <Icon
                    name={item.icon}
                    className="h-5 w-5"
                  />
                </span>

                {!isLeft && (
                  <div>
                    <p
                      dir="rtl"
                      className="
                        whitespace-nowrap
                        text-sm font-semibold
                        text-white/95
                      "
                    >
                      {item.ar}
                    </p>

                    <p
                      dir="ltr"
                      className="
                        mt-1 whitespace-nowrap
                        text-xs text-amber-100/70
                      "
                    >
                      {item.en}
                    </p>
                  </div>
                )}
              </div>

              {isLeft && (
                <div
                  className="
                    flex w-16 items-center
                    xl:w-20
                  "
                >
                  <span
                    className="
                      h-px flex-1
                      bg-linear-to-r
                      from-amber-400/10
                      to-amber-300/80
                    "
                  />

                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(196,181,253,.9)]" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default HeroCallouts;