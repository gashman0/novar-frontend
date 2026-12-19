import React from "react";

export interface LegalNoticeProps {
  companyName?: string;
  copyrightYear?: number;
  className?: string;
}

const LegalNotice: React.FC<LegalNoticeProps> = ({
  companyName = "InvestNovar",
  copyrightYear = new Date().getFullYear(),
  className = "",
}) => {
  return (
    <section
      className={`w-full border-t border-white/10 bg-[#160609] px-5 py-10 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
              Legal information
            </p>

            <h2 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
              Important notice
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#ADAEB0]">
              Please review the information below before using the
              {` ${companyName} `}platform and its services.
            </p>
          </div>

          <div className="space-y-6 text-sm leading-7 text-[#ADAEB0]">
            {/* <div>
              <h3 className="mb-2 font-semibold text-white">
                General information
              </h3>
              <p>
                Information presented on this website is provided to explain
                the platform, its services, and available investment options.
                It should not be interpreted as personalized financial,
                investment, tax, or legal advice. Users should review the
                applicable investment terms and consider their individual
                circumstances before participating.
              </p>
            </div> */}

            <div>
              <h3 className="mb-2 font-semibold text-white">
                Investment commitments
              </h3>
              <p>
                {companyName} operates an investment model based on defined
                returns under the applicable investment plans. Once an
                investment is accepted under the relevant terms, the company
                is committed to paying the agreed ROI according to the stated
                investment schedule. These agreed returns are designed to
                remain independent of cryptocurrency market price movements.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">
                Defined returns and investment terms
              </h3>
              <p>
                Investment plans provide information about applicable ROI
                rates, investment amounts, durations, and payment conditions.
                Returns are determined by the agreed terms of the selected
                plan. Investors should review the relevant plan details and
                understand the conditions governing their investment,
                including maturity and withdrawal requirements.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">
                Platform and operational considerations
              </h3>
              <p>
                Although agreed investment returns are designed not to depend
                on cryptocurrency market performance, the availability of
                platform services, blockchain networks, and withdrawal
                processing may be affected by technical, operational, or
                external conditions. The company's ability to fulfil its
                payment obligations is also an important consideration.
                Applicable investment and platform terms govern these matters.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">
                Third-party information and services
              </h3>
              <p>
                This website may reference third-party websites, products, or
                services. Such references are provided for convenience and
                do not necessarily represent an endorsement. Third-party
                services are subject to their own terms and privacy policies.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">
                Service terms
              </h3>
              <p>
                Access to and use of the platform are subject to the applicable
                terms, policies, eligibility requirements, and product-specific
                conditions. Please review the relevant documents before using
                any service or confirming an investment.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#777b83]">
            © {copyrightYear} {companyName}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#ADAEB0]">
            <a
              href="/terms"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </a>

            <a
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="/risk-disclosure"
              className="transition-colors hover:text-white"
            >
              Risk Disclosure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalNotice;