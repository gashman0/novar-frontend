
import { PlayCircle } from "lucide-react";

const VideoSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#160609] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-[#D53E0F]">
            Discover InvestNovar
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            A Smarter Approach to{" "}
            <span className="text-[#D53E0F]">Investing.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#ADAEB0] sm:text-lg">
            Get to know InvestNovar, explore our platform, and discover
            the tools and opportunities available to help you manage
            your investment journey.
          </p>
        </div>

        {/* Video container */}
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#9B0F06]/30 bg-[#250F12] shadow-[0_25px_80px_rgba(0,0,0,0.4)]">
            <video
            className="aspect-video w-full object-cover"
            controls
            playsInline
            preload="metadata"
            >
            <source
                src="https://res.cloudinary.com/c9watskl/video/upload/v1797896820/InvestNovar-compressed.mp4"
                type="video/mp4"
            />
            Your browser does not support video playback.
            </video>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
