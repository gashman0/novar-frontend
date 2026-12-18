import React from "react";

export interface AiIntegrationProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  tools?: string[];
  className?: string;
  onGetStarted?: () => void;
}

const defaultTools = [
  "ChatGPT",
  "Claude",
  "Grok",
  "Perplexity",
];

const AiIntegration: React.FC<AiIntegrationProps> = ({
  eyebrow = "Smarter Research",
  title = "Bring AI Into Your Research Workflow.",
  description = "Artificial intelligence tools can help you explore financial topics, understand market information, and organise your research. Use them alongside your own judgement when evaluating investment opportunities.",
  imageSrc,
  imageAlt = "InvestNovar investment dashboard",
  tools = defaultTools,
  className = "",
  onGetStarted,
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-[#160609] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 ${className}`}
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#5E0006]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D53E0F]/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Text content */}
        <div>
          <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
            <span className="h-px w-7 bg-[#D53E0F]" />
            {eyebrow}
          </span>

          <h2 className="max-w-xl text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            {description}
          </p>

          {/* AI tools */}
          <div className="mt-9">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#777d87]">
              AI tools for independent research
            </p>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool, index) => (
                <span
                  key={`${tool}-${index}`}
                  className="inline-flex items-center rounded-lg border border-white/10 bg-[#291316] px-4 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-white/20 hover:bg-[#351418]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10">
            {onGetStarted ? (
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#9B0F06] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D53E0F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Started
                <span className="text-lg">→</span>
              </button>
            ) : (
              <a
                href="/signup"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#9B0F06] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D53E0F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Started
                <span className="text-lg">→</span>
              </a>
            )}
          </div>

          <p className="mt-5 max-w-lg text-xs leading-6 text-[#777d87]">
            AI-generated information may be inaccurate or incomplete.
            Always verify information independently. AI tools do not
            replace professional financial advice or your own investment
            decisions.
          </p>
        </div>

        {/* Visual panel */}
        <div className="relative">
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#5E0006]/10 via-transparent to-[#D53E0F]/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-5 shadow-2xl shadow-black/40 sm:p-8">
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm font-semibold text-white">
                  Research workspace
                </p>
                <p className="mt-1 text-xs text-[#777d87]">
                  Explore. Understand. Evaluate.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D53E0F]/30 bg-[#D53E0F]/10">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-[#D53E0F]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12m0-12.72-2.12 2.12m-8.48 8.48-2.12 2.12" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
            </div>

            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                className="mb-8 block max-h-[360px] w-full rounded-xl border border-white/10 object-cover object-top"
              />
            ) : (
              <div className="mb-8 rounded-xl border border-white/[0.08] bg-[#160609]/70 p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D53E0F]" />
                  <span className="text-xs font-medium text-[#ADAEB0]">
                    Research workflow
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="max-w-[85%] rounded-xl rounded-tl-none border border-white/10 bg-[#291316] p-4">
                    <p className="text-xs leading-6 text-white/80 sm:text-sm">
                      What factors should I research before evaluating an
                      investment opportunity?
                    </p>
                  </div>

                  <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-none border border-[#9B0F06]/20 bg-[#250F12] p-4">
                    <p className="text-xs leading-6 text-[#EED9B9] sm:text-sm">
                      Consider the business model, financial position,
                      risks, fees, market conditions, and the terms of
                      the investment.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D53E0F]" />
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#777d87]">
                      Illustrative example
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="text-xs text-[#777d87]">Research</p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Explore information
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="text-xs text-[#777d87]">Evaluation</p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Review the risks
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiIntegration;