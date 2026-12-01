import { ArrowDown, MapPin } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

const heroImages = [
  "/images/family.jpg",
  "/images/hero.jpg",
  "/images/hero-02.jpg",
  "/images/hero-03.jpg",
  "/images/hero-04.jpg",
];

export default function Hero({ scrollTo }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 py-32 text-center text-ivory"
    >
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          speed={1500}
          loop
          allowTouchMove={false}
          className="h-full w-full"
        >
          {heroImages.map((image, index) => (
            <SwiperSlide key={image}>
              <img
                src={image}
                alt={`Reverend Cherish Ayo ${index + 1}`}
                className="h-full w-full object-cover object-center"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="absolute inset-0 z-1 bg-black/10" />
      <div className="absolute inset-0 z-2 bg-linear-to-b from-black/50 via-ink/90 to-ink/95" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <span className="hero-fade hero-delay-1 text-[10px] font-bold tracking-[0.28em] text-[#dfc58e] md:text-xs">
          A CELEBRATION OF LIFE, LOVE & LEGACY
        </span>

        <div className="hero-fade hero-delay-2 my-7 text-2xl text-champagne">
          ✦
        </div>

        <p className="hero-rise hero-delay-2 font-display text-7xl leading-none text-champagne md:text-8xl">
          40<sup className="text-2xl">th</sup>
        </p>

        <h1 className="hero-rise hero-delay-3 mt-4 font-display text-5xl font-medium leading-tight md:text-8xl">
          Years of <em className="font-normal text-champagne">Grace</em>
        </h1>

        <p className="hero-fade hero-delay-4 mt-6 text-xs tracking-[0.3em] text-white/80 md:text-sm">
          A LIFE. A CALLING. A LEGACY.
        </p>

        <div className="hero-line mx-auto my-8 h-px w-24 bg-champagne/70" />

        <p className="hero-fade hero-delay-5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#dfc58e]">
          Celebrating
        </p>

        <h2 className="hero-rise hero-delay-5 mt-3 font-display text-3xl md:text-5xl">
          Reverend Cherish Ayo
        </h2>

        <p className="hero-fade hero-delay-6 mt-7 text-[10px] font-semibold tracking-[0.18em] text-white/85 md:text-xs">
          THURSDAY, 3RD DECEMBER 2026
          <span className="px-2 text-champagne">·</span>
          5:00 P.M.
        </p>

        <p className="hero-fade hero-delay-6 mt-4 flex items-center justify-center gap-2 text-xs text-white/75">
          <MapPin size={15} />
          The Meeting Point, Gudu, Abuja
        </p>

        <button
          onClick={() => scrollTo("story")}
          className="hero-rise hero-delay-7 mt-10 inline-flex items-center gap-3 border border-champagne px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f3dfae] transition duration-300 hover:bg-champagne hover:text-ink"
        >
          Discover the Story
          <ArrowDown size={16} />
        </button>
      </div>

      <div className="absolute bottom-10 right-8 hidden rotate-90 text-[9px] tracking-[0.25em] text-white/60 md:block">
        A REMARKABLE LIFE · A BEAUTIFUL LEGACY
      </div>
    </section>
  );
}
