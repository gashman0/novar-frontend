import {
  TrendingUp,
  CalendarDays,
  Wallet,
  ArrowUpRight,
  ChartNoAxesCombined,
  CircleAlert,
  Hourglass,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useGetUserInvestments } from "../../network/me/queries";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount || 0);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

const Investments = () => {
  const navigate = useNavigate();

  const { data, isLoading, isError, refetch } =
    useGetUserInvestments();

  const investments = data?.investments ?? [];
  const summary = data?.summary;

  const openInvestment = (investmentId: string) => {
    navigate(`/dashboard/investments/${investmentId}`);
  };

  return (
    <div className="space-y-8 text-white">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-semibold">My Investments</h2>
        <p className="mt-1 text-sm text-white/45">
          Manage your investments and monitor their performance.
        </p>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="flex min-h-[400px] flex-col items-center justify-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#9B0F06]" />
          <p className="text-sm text-white/50">
            Loading your investments...
          </p>
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-[#EED9B9]/20 bg-[#291316] px-5 text-center">
          <CircleAlert size={36} className="mb-4 text-red-400" />

          <h3 className="text-lg font-semibold">
            Unable to load investments
          </h3>

          <p className="mt-2 max-w-sm text-sm text-white/45">
            We couldn't retrieve your investment information.
            Please try again.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 rounded-lg bg-[#9B0F06] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#D53E0F]"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Investment content */}
      {!isLoading && !isError && (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              label="Total Invested"
              value={formatCurrency(summary?.totalInvested ?? 0)}
              description="Across all investments"
              icon={<Wallet size={19} />}
            />

            <SummaryCard
              label="Active Principal"
              value={formatCurrency(summary?.activePrincipal ?? 0)}
              description="Currently invested"
              icon={<ChartNoAxesCombined size={19} />}
            />

            <SummaryCard
              label="ROI Earned"
              value={formatCurrency(summary?.totalRoiEarned ?? 0)}
              description="ROI credited to your wallet"
              icon={<TrendingUp size={19} className="text-emerald-400" />}
              valueClass="text-emerald-400"
            />

            <SummaryCard
              label="Active Investments"
              value={String(summary?.activeInvestmentCount ?? 0)}
              description="Currently running"
              icon={<Hourglass size={19} />}
            />
          </div>

          {/* Investment list */}
          <section>
            <div className="mb-5">
              <h3 className="text-lg font-semibold">
                Your Investment Portfolio
              </h3>

              <p className="mt-1 text-sm text-white/40">
                Select an investment to view its full details and ROI history.
              </p>
            </div>

            {investments.length > 0 ? (
              <div className="space-y-3">
                {investments.map((investment: any) => {
                  const status = String(investment.status).toLowerCase();

                  const isActive = status === "active";
                  const isCompleted =
                    status === "completed" || status === "matured";
                  const isCancelled = status === "cancelled";

                  return (
                    <button
                      key={investment._id}
                      type="button"
                      onClick={() => openInvestment(investment.id || investment._id)}
                      className="group w-full rounded-xl border border-[#EED9B9]/20 bg-[#291316] p-4 text-left transition hover:border-[#EED9B9]/40 hover:bg-[#351418] sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        {/* Investment information */}
                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D53E0F]/10 text-sm font-bold text-[#EED9B9]">
                            {investment.asset}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="truncate text-sm font-semibold sm:text-base">
                                {investment.plan} Plan
                              </h4>

                              <span
                                className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                                  isActive
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : isCompleted
                                      ? "bg-blue-500/10 text-blue-400"
                                      : isCancelled
                                        ? "bg-red-500/10 text-red-400"
                                        : "bg-white/10 text-white/60"
                                }`}
                              >
                                {investment.status}
                              </span>
                            </div>

                            <p className="mt-1 text-xs text-[#EED9B9]/55">
                              {investment.asset} · Ref: {investment.id}
                            </p>
                          </div>
                        </div>

                        {/* Principal and maturity */}
                        <div className="flex shrink-0 items-center gap-3">
                          <div className="text-right">
                            <p className="text-[10px] text-[#EED9B9]/55 sm:text-xs">
                              Invested
                            </p>

                            <p className="mt-1 text-sm font-semibold sm:text-base">
                              {formatCurrency(investment.principal)}
                            </p>

                            <p className="mt-1 text-[10px] text-[#EED9B9]/55 sm:text-xs">
                              Matures {formatDate(investment.maturityDate)}
                            </p>
                          </div>

                          <ChevronRight
                            size={19}
                            className="text-[#EED9B9]/40 transition group-hover:translate-x-1 group-hover:text-[#EED9B9]"
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-[#EED9B9]/20 bg-[#291316] px-5 text-center">
                <Wallet size={36} className="mb-4 text-[#EED9B9]/40" />

                <h4 className="font-semibold">
                  No investments yet
                </h4>

                <p className="mt-2 max-w-sm text-sm text-white/45">
                  You haven't made any investments. Once you invest in a
                  plan, your investment details will appear here.
                </p>
              </div>
            )}
          </section>

          {/* Investment note */}
          <div className="rounded-xl border border-[#EED9B9]/20 bg-[#291316] p-5">
            <div className="flex items-start gap-3">
              <ArrowUpRight
                size={20}
                className="mt-0.5 shrink-0 text-[#EED9B9]/60"
              />

              <div>
                <h4 className="text-sm font-semibold">
                  Understanding your ROI
                </h4>

                <p className="mt-1 text-sm leading-6 text-white/45">
                  Your ROI accumulates throughout your investment period.
                  Accumulated ROI is credited to your wallet at maturity,
                  together with the return of your original cryptocurrency
                  principal.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

type SummaryCardProps = {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  valueClass?: string;
};

const SummaryCard = ({
  label,
  value,
  description,
  icon,
  valueClass = "",
}: SummaryCardProps) => (
  <div className="rounded-xl border border-[#EED9B9]/20 bg-[#291316] p-5">
    <div className="flex items-center justify-between">
      <p className="text-sm text-[#EED9B9]/65">{label}</p>
      <span className="text-[#EED9B9]/60">{icon}</span>
    </div>

    <h3 className={`mt-4 text-2xl font-semibold ${valueClass}`}>
      {value}
    </h3>

    <p className="mt-2 text-xs text-[#EED9B9]/45">{description}</p>
  </div>
);

export default Investments;