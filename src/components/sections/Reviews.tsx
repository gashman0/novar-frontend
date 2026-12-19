import React from "react";
import { Star, Quote, MessageSquareQuote } from "lucide-react";

interface Review {
  id: number;
  name: string;
  review: string;
  rating: number;
  initials: string;
}

const investorReviews: Review[] = [
{
    id: 1,
    name: "John Steve",
    initials: "JS",
    rating: 5,
    review:
      "I have received my second withdrawal, and the process was straightforward. The platform makes it easy to keep track of my investment and transactions.",
  },
  {
    id: 2,
    name: "Williams C.",
    initials: "WC",
    rating: 4,
    review:
      "The investment dashboard is easy to navigate, and I appreciate how clearly the investment plans and terms are presented.",
  },
  {
    id: 3,
    name: "Carrick",
    initials: "Ck",
    rating: 5,
    review:
      "My withdrawal was processed successfully. I like being able to monitor my wallet balance and transaction history in one place.",
  },
  {
    id: 4,
    name: "Mc Josh",
    initials: "MJ",
    rating: 5,
    review:
      "The platform provides a simple way to manage deposits, investments, and withdrawals. The experience has been easy to follow.",
  },
];

interface ReviewsProps {
  title?: string;
  description?: string;
  className?: string;
}

const Reviews: React.FC<ReviewsProps> = ({
  title = "What Investors Say",
  description = "Discover experiences and feedback from people using the InvestNovar platform.",
  className = "",
}) => {
  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={15}
        className={
          index < rating
            ? "fill-[#D53E0F] text-[#D53E0F]"
            : "fill-transparent text-[#777b83]"
        }
      />
    ));

  const renderCard = (review: Review, duplicate = false) => (
    <article
      key={`${duplicate ? "duplicate-" : ""}${review.id}`}
      className="flex w-[310px] shrink-0 flex-col rounded-2xl border border-[#EED9B9]/10 bg-gradient-to-br from-[#351418] to-[#1C0B0E] p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-[#D53E0F]/40 sm:w-[360px] sm:p-7"
    >
      <div className="mb-5 flex items-center justify-between">
        <Quote size={27} className="text-[#D53E0F]/70" />

        <div className="flex items-center gap-1">
          {renderStars(review.rating)}
        </div>
      </div>

      <p className="min-h-[120px] flex-1 text-sm leading-7 text-[#EED9B9]/85">
        "{review.review}"
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D53E0F]/30 bg-[#9B0F06]/20 text-sm font-bold text-[#EED9B9]">
          {review.initials}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">
            {review.name}
          </h3>

          {/* <p className="mt-1 text-xs text-[#ADAEB0]">
            Sample Review
          </p> */}
        </div>
      </div>
    </article>
  );

  return (
    <section
      className={`relative overflow-hidden border-y border-white/10 bg-[#160609] py-20 sm:py-24 ${className}`}
    >
      <style>{`
        @keyframes investnovar-reviews-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .investnovar-reviews-track {
          display: flex;
          width: max-content;
          animation: investnovar-reviews-scroll 45s linear infinite;
          will-change: transform;
        }

        .investnovar-reviews-track:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .investnovar-reviews-track {
            animation: none;
          }
        }
      `}</style>

      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#5E0006]/20 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#D53E0F]/10 blur-[130px]" />

      {/* Section heading */}
      <div className="relative mx-auto mb-12 max-w-7xl px-5 text-center sm:px-8 lg:px-12">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D53E0F]/20 bg-[#9B0F06]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EED9B9]">
          <MessageSquareQuote size={15} className="text-[#D53E0F]" />
          Investor Experiences
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
          {description}
        </p>
      </div>

      {/* Demo content notice */}
      <div className="relative mx-auto mb-6 max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="text-center text-xs text-[#EED9B9]/60">
          Demo reviews for layout preview. Replace with genuine investor
          feedback before publishing.
        </p>
      </div>

      {/* Infinite review slider */}
      <div className="relative">
        <div className="investnovar-reviews-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 gap-5 pr-5"
              aria-hidden={copy === 1}
            >
              {investorReviews.map((review) =>
                renderCard(review, copy === 1)
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom note */}
      <div className="relative mt-10 text-center">
        <p className="text-xs text-[#777b83]">
          Your investment experience matters to us.
        </p>
      </div>
    </section>
  );
};

export default Reviews;