import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Eye,
  ShieldCheck,
  Wallet,
  TrendingUp,
  Users,
  Compass,
  Layers3,
  CircleDollarSign,
  BookOpen,
} from "lucide-react";

interface SignInHintProps {
  children: React.ReactNode;
}

const SignInHint = ({ children }: SignInHintProps) => {
  const [showHint, setShowHint] = useState(false);

  return (
    <div
      className="group relative cursor-pointer"
      onClick={() => setShowHint((previous) => !previous)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setShowHint((previous) => !previous);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Preview only. Sign in to access this feature."
    >
      {children}

      <div
        className={`pointer-events-none absolute bottom-3 left-1/2 z-20 w-max max-w-[calc(100%-24px)] -translate-x-1/2 rounded-lg border border-[#EED9B9]/20 bg-[#160609] px-3 py-2 text-center text-xs font-medium text-[#EED9B9] shadow-xl transition-all duration-200 ${
          showHint
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:visible group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        }`}
      >
        <span className="flex items-center justify-center gap-2">
          <ShieldCheck size={14} className="shrink-0 text-[#D53E0F]" />
          Sign in to access this feature
        </span>
      </div>
    </div>
  );
};

const values = [
  {
    icon: ShieldCheck,
    title: "Responsibility",
    description:
      "We believe financial decisions should be approached with care, clear information, and an understanding of the risks involved.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "We aim to make platform features, investment terms, and account activity easier for users to understand.",
  },
  {
    icon: Users,
    title: "User Focus",
    description:
      "We put the user experience at the center of how we design and improve our platform.",
  },
  {
    icon: Compass,
    title: "Continuous Improvement",
    description:
      "We seek to improve our technology, platform experience, and available tools as the digital asset landscape evolves.",
  },
];

const services = [
  {
    icon: Wallet,
    title: "Digital Asset Wallets",
    description:
      "A platform experience for managing supported digital asset balances and viewing their corresponding values.",
  },
  {
    icon: TrendingUp,
    title: "Investment Plans",
    description:
      "Structured investment options with defined terms and plan details available for users to review.",
  },
  {
    icon: Layers3,
    title: "Investment Tracking",
    description:
      "Account tools that help users follow investment activity, balances, and relevant transaction records.",
  },
  {
    icon: CircleDollarSign,
    title: "Deposits and Withdrawals",
    description:
      "Features for funding accounts and submitting withdrawal requests through supported digital asset networks.",
  },
];

const Company = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#160609] text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10 bg-[#1C0B0E]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#9B0F06]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#D53E0F]/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#9B0F06]/30 bg-[#9B0F06]/10 px-4 py-2 text-sm text-[#EED9B9]">
              <Compass size={17} />
              Discover InvestNovar
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              A platform built around{" "}
              <span className="text-[#D53E0F]">digital assets.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              InvestNovar brings digital asset wallets, investment options, and
              account management tools together in one platform designed to
              make navigating digital asset investments more straightforward.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9B0F06] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D53E0F]"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/#investment-plans"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#D53E0F] hover:text-[#D53E0F]"
              >
                Explore Investment Plans
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          {/* Platform illustration */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-[#9B0F06]/10 blur-3xl" />

            <SignInHint>
              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-6 shadow-2xl sm:p-8 transition duration-200 group-hover:border-[#D53E0F]/40">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-sm text-[#ADAEB0]">
                      InvestNovar Platform
                    </p>
                    <h2 className="mt-1 text-xl font-semibold">
                      Your investment overview
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D53E0F]/10 text-[#D53E0F]">
                    <Layers3 size={22} />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-[#160609]/80 p-5">
                  <p className="text-sm text-[#ADAEB0]">
                    Digital asset account
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-2xl font-bold">USDT</span>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-[#ADAEB0]">
                      Account overview
                    </span>
                  </div>
                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-[#D53E0F]" />
                  </div>
                  <p className="mt-3 text-xs text-[#ADAEB0]">
                    Illustrative platform preview
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  {[
                    { icon: Wallet, label: "Wallet Management" },
                    { icon: TrendingUp, label: "Investment Plans" },
                    { icon: Layers3, label: "Activity Tracking" },
                    { icon: CircleDollarSign, label: "Transactions" },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition duration-200 group-hover:border-[#EED9B9]/20"
                      >
                        <Icon size={20} className="text-[#D53E0F]" />
                        <p className="mt-3 text-sm font-medium text-white">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </SignInHint>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Bringing digital asset tools into one experience.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            <p>
              InvestNovar is a digital asset investment platform designed to
              bring together account management, supported cryptocurrency
              wallets, and structured investment options.
            </p>

            <p>
              The platform gives users a place to review available investment
              plans, manage supported asset balances, monitor account activity,
              and access deposit and withdrawal features.
            </p>

            <p>
              Our focus is on building an accessible and organized platform
              experience while recognizing that digital asset investments
              involve financial and market risks.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="border-y border-white/10 bg-[#1C0B0E]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:grid-cols-2 lg:px-12 lg:py-24">
          <SignInHint>
            <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-8 transition duration-200 group-hover:border-[#D53E0F]/40 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D53E0F]/10 text-[#D53E0F]">
                <Target size={27} />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
                Our Mission
              </p>

              <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                Make digital asset investment tools more accessible and
                understandable.
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
                Our mission is to provide a structured platform where users can
                access digital asset account tools, explore investment options,
                and monitor their activity with greater clarity.
              </p>
            </div>
          </SignInHint>

          <SignInHint>
            <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-8 transition duration-200 group-hover:border-[#D53E0F]/40 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9B0F06]/10 text-[#D53E0F]">
                <Eye size={27} />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
                Our Vision
              </p>

              <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                Build a more organized digital asset investment experience.
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
                We aim to continually develop a platform that brings useful
                digital asset features together, supports informed decisions,
                and evolves alongside the changing digital asset environment.
              </p>
            </div>
          </SignInHint>
        </div>
      </section>

      {/* What we offer */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
            What We Offer
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Tools for your digital asset journey.
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Explore the core features available through the InvestNovar
            platform.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <SignInHint key={service.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#291316]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D53E0F]/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D53E0F]/10 text-[#D53E0F]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                    {service.description}
                  </p>
                </div>
              </SignInHint>
            );
          })}
        </div>
      </section>

      {/* Guiding principles */}
      <section className="border-y border-white/10 bg-[#1C0B0E]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
              What Guides Us
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Principles behind the platform.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              The way we build and improve InvestNovar is shaped by principles
              that encourage clarity, responsibility, and a useful user
              experience.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <SignInHint key={value.title}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#291316]/70 p-6 transition duration-200 hover:border-[#D53E0F]/40">
                    <Icon size={25} className="text-[#D53E0F]" />

                    <h3 className="mt-5 font-semibold">{value.title}</h3>

                    <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                      {value.description}
                    </p>
                  </div>
                </SignInHint>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsible investing */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D53E0F]/10 text-[#D53E0F]">
              <BookOpen size={23} />
            </div>

              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                Invest with confidence. Grow with certainty.
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
                At InvestNovar, your investment is guided by clearly defined terms
                and a commitment to delivering the agreed returns. Your stated ROI
                is determined by your selected investment plan, not by short-term
                cryptocurrency market movements. We are committed to honouring
                the investment terms and ensuring a transparent, dependable
                investment experience from deposit to withdrawal.
              </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/security"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-[#D53E0F] hover:text-[#D53E0F]"
            >
              Security
              <ArrowUpRight size={17} />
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
      </section>

      {/* Final CTA */}
      <section className="border-t border-white/10 bg-[#1C0B0E]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Explore the InvestNovar platform.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Discover available investment options and the tools designed to
            help you manage your digital asset account.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-[#9B0F06] px-6 py-3.5 text-sm font-semibold transition hover:bg-[#D53E0F]"
            >
              Open an Account
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/#investment-plans"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:border-[#D53E0F] hover:text-[#D53E0F]"
            >
              View Investment Plans
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Company;