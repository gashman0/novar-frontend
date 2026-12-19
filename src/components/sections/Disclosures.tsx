import React from "react";

export interface Disclosure {
  title: string;
  content: string;
}

export interface DisclosuresProps {
  title?: string;
  description?: string;
  disclosures?: Disclosure[];
  className?: string;
}

const defaultDisclosures: Disclosure[] = [
  {
    title: "Committed Investment Returns",
    content:
      "InvestNovar's investment model is designed around defined ROI commitments. Returns are based on the terms of the selected investment plan rather than fluctuations in cryptocurrency market prices.",
  },
  {
    title: "ROI Payment Commitment",
    content:
      "Once an investment is accepted under the applicable plan terms, InvestNovar is committed to paying the agreed returns according to the stated investment schedule, regardless of changes in prevailing digital asset market conditions.",
  },
  {
    title: "Clear and Defined Investment Terms",
    content:
      "Each investment plan provides defined information about its expected returns, duration, and applicable conditions. Investors can review these details before committing funds so they understand what their selected plan provides.",
  },
  {
    title: "Transparent Account Management",
    content:
      "InvestNovar provides account tools that allow users to monitor their investments, review transaction activity, and track relevant balances and investment information throughout their participation on the platform.",
  },
  {
    title: "Platform and Operational Considerations",
    content:
      "Although agreed investment returns are designed not to depend on market performance, investors should understand that participation still depends on InvestNovar's ability to meet its obligations and on the availability of its platform, account, and withdrawal services. Applicable terms and conditions should always be reviewed.",
  },
];

const Disclosures: React.FC<DisclosuresProps> = ({
  title = "Our Investment Commitments & Disclosures",
  description = "InvestNovar is built around defined investment terms and a commitment to delivering the agreed returns. Review the following information to understand how our investment model works.",
  disclosures = defaultDisclosures,
  className = "",
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-[#160609] px-5 py-16 sm:px-8 lg:px-12 lg:py-20 ${className}`}
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#D53E0F]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
            <span className="h-px w-7 bg-[#D53E0F]" />
            Investment Information
          </span>

          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#ADAEB0] sm:text-base">
            {description}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {disclosures.map((disclosure, index) => (
            <article
              key={`${disclosure.title}-${index}`}
              className="rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-5 sm:p-6"
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#9B0F06]/30 bg-[#9B0F06]/10 text-xs font-semibold text-[#D53E0F]">
                  {index + 1}
                </span>

                <h3 className="text-base font-semibold text-white">
                  {disclosure.title}
                </h3>
              </div>

              <p className="pl-10 text-sm leading-7 text-[#ADAEB0]">
                {disclosure.content}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 border-t border-white/[0.08] pt-6">
          <p className="text-xs leading-6 text-[#777d87]">
            Investment returns are subject to the applicable investment plan
            terms and InvestNovar's ability to fulfil its commitments.
            Please review the relevant product documentation and platform
            terms before participating.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Disclosures;