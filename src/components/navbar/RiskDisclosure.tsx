import React from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  TrendingUp,
  Bitcoin,
  ShieldAlert,
  Wallet,
  Network,
  Clock,
  Scale,
  ArrowRight,
  FileText,
  CircleAlert,
  LockKeyhole,
} from "lucide-react";

const riskSections = [
  {
    id: "market-volatility",
    icon: TrendingUp,
    title: "1. Investment Returns and Market Conditions",
    paragraphs: [
      "InvestNovar's investment model is designed around defined ROI commitments. The agreed returns under an accepted investment plan are based on the plan's stated terms and are not calculated from daily cryptocurrency market price movements.",
      "Changes in the market value of supported digital assets do not, by themselves, change the agreed ROI payable under an investment plan.",
      "Investors should review the applicable plan details to understand the agreed return, investment duration, payment schedule, and other conditions.",
    ],
  },
  {
    id: "investment-commitment",
    icon: ShieldAlert,
    title: "2. Investment and ROI Commitment",
    paragraphs: [
      "InvestNovar is committed to paying the returns specified in an accepted investment plan in accordance with the applicable investment terms.",
      "The investment model is designed to provide investors with defined returns rather than making their agreed ROI dependent on cryptocurrency market performance.",
      "As with any financial commitment, the company's ability to fulfil its obligations is an important consideration. Investors should review the applicable terms and understand the arrangements governing their investment.",
    ],
  },
  {
    id: "investment-plans",
    icon: TrendingUp,
    title: "3. Investment Plan Terms",
    paragraphs: [
      "InvestNovar offers investment plans with specified investment amounts, durations, and stated daily ROI figures. Each plan provides information about the returns applicable to that investment.",
      "The ROI and projected returns displayed for a plan are calculated using its stated terms. The applicable investment agreement determines the amount payable and the conditions governing payment.",
      "Investment funds may be subject to restrictions during an active investment period. Access to committed principal before maturity may be limited by the applicable plan terms.",
      "Before confirming an investment, review the plan duration, return terms, maturity process, and withdrawal requirements.",
    ],
  },
  {
    id: "digital-assets",
    icon: Bitcoin,
    title: "4. Digital Asset Considerations",
    paragraphs: [
      "InvestNovar supports digital assets that operate on their respective blockchain networks. These assets may have different technical characteristics, network requirements, and market values.",
      "Although agreed investment ROI under the applicable plan is designed not to depend on cryptocurrency market movements, digital assets themselves can still experience changes in market value.",
      "Investors should understand the supported assets and networks involved in their account activity and follow the platform's instructions when making digital asset transfers.",
    ],
  },
  {
    id: "blockchain",
    icon: Network,
    title: "5. Blockchain and Transaction Considerations",
    paragraphs: [
      "Digital asset transfers take place on blockchain networks that operate independently of InvestNovar.",
      "Transactions may take time to receive network confirmations due to congestion, confirmation requirements, technical interruptions, or other network conditions.",
      "Blockchain transactions are generally difficult or impossible to reverse once confirmed. Sending funds to an incorrect wallet address or through an unsupported network may result in permanent loss.",
      "Always verify the destination address, asset, and network before confirming a transfer.",
    ],
  },
  {
    id: "wallet",
    icon: Wallet,
    title: "6. Wallet and Account Security",
    paragraphs: [
      "InvestNovar provides account and wallet features for managing supported digital assets and viewing relevant account activity.",
      "Users are responsible for protecting their login details and maintaining the security of the devices and email accounts they use to access the platform.",
      "Unauthorized access, compromised credentials, lost recovery information, or security incidents may affect account access and digital asset security.",
      "Use secure devices, avoid suspicious links, and never disclose private keys or wallet recovery phrases.",
    ],
  },
  {
    id: "liquidity",
    icon: Clock,
    title: "7. Withdrawals and Payment Processing",
    paragraphs: [
      "InvestNovar provides withdrawal features through supported digital asset networks, subject to the applicable platform and investment terms.",
      "Withdrawal requests may require processing, verification, or review before completion. Processing times may vary depending on platform procedures and blockchain network conditions.",
      "Funds committed to an active investment plan remain subject to that plan's duration and withdrawal conditions. At maturity, the applicable investment proceeds are handled in accordance with the agreed investment terms.",
      "Users should review withdrawal requirements and applicable fees before submitting a request.",
    ],
  },
  {
    id: "stablecoins",
    icon: Scale,
    title: "8. Stablecoin Considerations",
    paragraphs: [
      "Stablecoins such as USDT are designed to maintain a value linked to a reference currency, commonly the US dollar. Their market prices and redemption values may nevertheless fluctuate.",
      "Stablecoins may also be subject to issuer, reserve, redemption, regulatory, liquidity, and blockchain-related considerations.",
      "The agreed ROI under an applicable InvestNovar investment plan is determined by the plan terms rather than changes in the market price of the supported stablecoin.",
    ],
  },
  {
    id: "technology",
    icon: ShieldAlert,
    title: "9. Technology and Operational Considerations",
    paragraphs: [
      "Access to digital asset platforms depends on internet connectivity, software systems, external infrastructure, and blockchain networks.",
      "System maintenance, service interruptions, software defects, cyber incidents, or third-party service failures may temporarily affect the availability or functionality of certain platform features.",
      "InvestNovar seeks to maintain appropriate security and operational safeguards. However, no online platform can guarantee uninterrupted service or complete protection against every security threat.",
      "Operational disruptions may affect account access or processing times and should be considered separately from the agreed ROI terms of an investment plan.",
    ],
  },
  {
    id: "regulatory",
    icon: Scale,
    title: "10. Regulatory and Legal Considerations",
    paragraphs: [
      "Laws and regulatory requirements relating to digital assets differ between countries and may change over time.",
      "Changes in applicable laws, government policies, or regulatory interpretations may affect the availability, use, or treatment of digital asset services.",
      "Users are responsible for understanding the laws and obligations applicable to them, including any tax obligations arising from their digital asset activities.",
    ],
  },
  {
    id: "independent",
    icon: FileText,
    title: "11. Independent Investment Decisions",
    paragraphs: [
      "Information presented on the InvestNovar platform is intended to explain platform features, investment options, and applicable investment plan terms.",
      "Unless expressly agreed otherwise in a separate written arrangement, platform information should not be treated as individualized financial, investment, tax, or legal advice.",
      "Investors should review the available information, understand the applicable investment terms, and seek independent professional advice where appropriate.",
    ],
  },
];

const RiskDisclosure = () => {
  return (
    <main className="min-h-screen bg-[#160609] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#1C0B0E]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#5E0006]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#D53E0F]/5 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D53E0F]/20 bg-[#D53E0F]/5 px-4 py-2 text-sm text-[#EED9B9]">
            <ShieldAlert size={17} />
            Investment Information
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Understand our{" "}
            <span className="text-[#D53E0F]">investment commitments.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
            InvestNovar's investment model is built around defined ROI
            commitments. Understand how our investment plans work, how agreed
            returns are determined, and the operational considerations
            associated with digital asset services.
          </p>

          {/* <p className="mt-8 text-sm text-[#ADAEB0]">
            Effective date: [Insert effective date]
          </p> */}
        </div>
      </section>

      {/* Main information */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-[#D53E0F]/25 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-6 sm:p-8">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D53E0F]/10 text-[#D53E0F]">
              <ShieldAlert size={25} />
            </div>

            <div>
              <h2 className="text-lg font-bold">
                Defined returns, independent of market movements.
              </h2>

              <p className="mt-3 text-sm leading-8 text-[#ADAEB0] sm:text-base">
                InvestNovar's investment plans are structured around stated
                ROI commitments. The agreed returns under an accepted plan
                are determined by its applicable terms, rather than daily
                cryptocurrency price fluctuations. Investors should
                understand the investment agreement, including the company's
                payment obligations and the conditions governing their
                investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment overview cards */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {[
          {
            icon: TrendingUp,
            title: "Defined ROI",
            description:
              "Investment returns are determined by the agreed terms of the selected plan.",
          },
          {
            icon: ShieldAlert,
            title: "ROI Commitment",
            description:
              "InvestNovar is committed to the agreed returns under accepted investment plans.",
          },
          {
            icon: Network,
            title: "Transfer Awareness",
            description:
              "Verify blockchain networks and wallet addresses when making transfers.",
          },
          {
            icon: LockKeyhole,
            title: "Account Security",
            description:
              "Protect your account credentials and follow recommended security practices.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#291316] p-6"
            >
              <Icon size={24} className="text-[#D53E0F]" />
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Detailed disclosure */}
      <section className="mx-auto max-w-5xl space-y-5 px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
            Investment Considerations
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Important information about your investment.
          </h2>

          <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            The following information explains InvestNovar's investment
            commitments and important considerations associated with digital
            asset activities and the platform's services.
          </p>
        </div>

        {riskSections.map((section) => {
          const Icon = section.icon;

          return (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#291316]/70 p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9B0F06]/10 text-[#D53E0F]">
                  <Icon size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold sm:text-xl">
                    {section.title}
                  </h3>

                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm leading-8 text-[#ADAEB0] sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Final acknowledgement */}
      <section className="border-y border-white/10 bg-[#1C0B0E]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9B0F06]/10 text-[#D53E0F]">
              <ShieldAlert size={27} />
            </div>

            <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
              Invest with clarity and confidence.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Take time to understand the agreed returns, duration, and
              conditions of your selected investment plan. While the ROI
              commitment is designed to remain independent of cryptocurrency
              market movements, platform operations, blockchain transactions,
              and the company's ability to fulfil its obligations remain
              important considerations.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/terms-of-service"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-[#D53E0F] hover:text-[#D53E0F]"
              >
                Terms of Service
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-[#D53E0F] hover:text-[#D53E0F]"
              >
                How It Works
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9B0F06] px-5 py-3 text-sm font-semibold transition hover:bg-[#D53E0F]"
              >
                Contact Us
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default RiskDisclosure;