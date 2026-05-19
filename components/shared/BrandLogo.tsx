import Image from "next/image";

type BrandLogoProps = {
  theme?: "light" | "dark";
  size?: "default" | "compact";
  subtitle?: string;
  className?: string;
};

const sizeStyles = {
  default: {
    wrapper: "gap-4",
    cubeWidth: 54,
    cubeClassName: "w-10 sm:w-13",
    titleClassName: "text-[1.8rem] sm:text-[2.3rem] tracking-[-0.06em]",
    subtitle: "text-[11px] tracking-[0.22em]",
  },
  compact: {
    wrapper: "gap-3",
    cubeWidth: 42,
    cubeClassName: "w-8.5 sm:w-10.5",
    titleClassName: "text-[1.35rem] sm:text-[1.6rem] tracking-[-0.06em]",
    subtitle: "text-[10px] tracking-[0.18em]",
  },
} as const;

export default function BrandLogo({
  theme = "light",
  size = "default",
  subtitle,
  className = "",
}: BrandLogoProps) {
  const styles = sizeStyles[size];
  const isDark = theme === "dark";
  const titleColor = isDark ? "text-slate-50" : "text-[#0a2c73]";
  const accentColor = "text-[#1db7f4]";
  const subtitleColor = isDark ? "text-slate-300" : "text-[#5b6b86]";
  const resolvedSubtitle = subtitle ?? (size === "default" ? "Hielo de alta calidad a un solo clic" : "");

  return (
    <div className={["flex w-fit items-start", styles.wrapper, className].join(" ").trim()}>
      <div
        className={[
          "shrink-0 overflow-hidden rounded-xl",
          isDark ? "bg-white/96 p-1.5 shadow-[0_16px_28px_rgba(15,23,42,0.22)]" : "",
        ]
          .join(" ")
          .trim()}
      >
        <Image
          src="/images/nordika/logo-cube-demo.svg"
          alt="Cubo Nordika Ice"
          width={styles.cubeWidth}
          height={styles.cubeWidth}
          priority
          className={["h-auto object-contain", styles.cubeClassName].join(" ")}
        />
      </div>

      <div className="min-w-0">
        <p
          className={[
            "font-black uppercase leading-none whitespace-nowrap",
            styles.titleClassName,
            titleColor,
          ].join(" ")}
        >
          <span>NORDIKA</span> <span className={accentColor}>ICE</span>
        </p>
        {resolvedSubtitle ? (
          <p
            className={[
              "mt-2 max-w-full font-semibold uppercase leading-tight",
              styles.subtitle,
              subtitleColor,
            ].join(" ")}
          >
            {resolvedSubtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}