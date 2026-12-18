import React from "react";

export interface PlatformLink {
  label: string;
  href: string;
  accent?: string;
}

export interface PlatformsProps {
  imageSrc: string;
  imageAlt?: string;
  eyebrow?: string;
  titleLines?: string[];
  description?: string[];
  links?: PlatformLink[];
  className?: string;
}

const defaultLinks: PlatformLink[] = [
  {
    label: "Client Dashboard",
    href: "/dashboard",
    accent: "#9B0F06",
  },
  {
    label: "Investment Plans",
    href: "/investment-plans",
    accent: "#D53E0F",
  },
  {
    label: "Digital Assets",
    href: "/digital-assets",
    accent: "#5E0006",
  },
  {
    label: "Portfolio Overview",
    href: "/dashboard",
    accent: "#EED9B9",
  },
];

const Platforms: React.FC<PlatformsProps> = ({
  imageSrc,
  imageAlt = "InvestNovar investment platform interface",
  eyebrow = "The InvestNovar Experience",
  titleLines = ["Your Investments.", "One Connected Platform."],
  description = [
    "Access your investment information, explore opportunities, and manage your portfolio through one connected experience.",
    "InvestNovar brings essential account tools together to help you stay informed and in control.",
  ],
  links = defaultLinks,
  className = "",
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-[#160609] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 ${className}`}
    >
      {/* Ambient background lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#5E0006]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#D53E0F]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
            <span className="h-px w-7 bg-[#D53E0F]" />
            {eyebrow}
            <span className="h-px w-7 bg-[#D53E0F]" />
          </span>

          <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {titleLines.map((line, index) => (
              <React.Fragment key={`${line}-${index}`}>
                {line}
                {index !== titleLines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h2>

          <div className="mx-auto mt-6 max-w-2xl space-y-3">
            {description.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-7 text-[#ADAEB0] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Platform links */}
        <div className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mb-16 lg:grid-cols-4">
          {links.map((link, index) => (
            <a
              key={`${link.label}-${index}`}
              href={link.href}
              className="group flex min-h-[76px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#351418] to-[#250F12] px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#291316]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full shadow-[0_0_12px_currentColor]"
                  style={{
                    backgroundColor: link.accent || "#9B0F06",
                    color: link.accent || "#9B0F06",
                  }}
                />

                <span className="truncate text-sm font-semibold text-white transition-colors group-hover:text-white/80 sm:text-base">
                  {link.label}
                </span>
              </div>

              <span className="shrink-0 text-lg text-[#ADAEB0] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#D53E0F]">
                →
              </span>
            </a>
          ))}
        </div>

        {/* Platform image */}
        <div className="relative">
          <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-r from-[#9B0F06]/10 via-transparent to-[#D53E0F]/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#160609] shadow-2xl shadow-black/40">
            <div className="flex h-11 items-center justify-between border-b border-white/[0.08] bg-[#250F12] px-4 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#9B0F06]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D53E0F]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#EED9B9]" />
              </div>

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#777d87] sm:text-xs">
                InvestNovar Platform
              </span>

              <span className="w-10" />
            </div>

            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              className="block h-auto max-h-[680px] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Platforms;