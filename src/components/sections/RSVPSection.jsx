import { ArrowRight } from "lucide-react";

export default function RSVPSection({ setActiveModal }) {
  return (
    <section className="bg-wine-dark px-[max(7vw,24px)] py-27.5 text-center text-white max-[760px]:py-19.5">
      <span className="text-[10px] font-bold tracking-[0.23em] text-[#dfc58e]">
        WE WOULD LOVE TO CELEBRATE WITH YOU
      </span>

      <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none text-white">
        Will you <em className="text-champagne">join us?</em>
      </h2>

      <p className="mx-auto mt-6 max-w-162.5 text-sm leading-[1.9] text-[#dfd0c4]">
        Thursday, December 3, 2026 · 5:00 P.M. · The Meeting Point, Gudu, Abuja
      </p>

      <button
        className="mt-8 inline-flex items-center justify-center gap-3 bg-[#b99a55] px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-[#251e15] transition duration-300 hover:-translate-y-0.5 hover:bg-[#d0b36d]"
        onClick={() => setActiveModal("rsvp")}
      >
        RSVP Now
        <ArrowRight size={16} />
      </button>

      <small className="mt-5 block text-[10px] text-[#dfd0c4]">
        One invitation admits one person only.
      </small>
    </section>
  );
}
