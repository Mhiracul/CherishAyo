import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function VideoSection() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;

    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section className="bg-ink px-5 py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#dfc58e]">
            Beyond the moments
          </p>

          <div className="my-5 text-2xl text-champagne">✦</div>

          <h2 className="font-display text-4xl md:text-6xl">
            A Moment to <em className="text-champagne">Remember</em>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65">
            Some memories deserve more than words. A glimpse into the beautiful
            moments, love and memories that make this life special.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-black">
          {/* Sound toggle */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
            className="absolute right-4 top-4 z-20 inline-flex items-center gap-2 border border-champagne/50 bg-ink/80 px-4 py-1 text-[1px] font-medium rounded-full uppercase tracking-wider text-[#f3dfae] backdrop-blur-sm transition hover:bg-champagne hover:text-ink"
          >
            {isMuted ? (
              <>
                <VolumeX size={16} />
                Sound on
              </>
            ) : (
              <>
                <Volume2 size={16} />
                Sound off
              </>
            )}
          </button>

          <video
            ref={videoRef}
            className="aspect-video h-225 w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster="/images/family.jpg"
            muted={isMuted}
          >
            <source src="/videos/cherish-and-family.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
      </div>
    </section>
  );
}
