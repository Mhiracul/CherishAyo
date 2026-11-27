import { CalendarDays, Clock3, MapPin, ArrowRight } from "lucide-react";

export default function Celebration({ timeLeft, setActiveModal }) {
  return (
    <section
      className="px-[max(7vw,24px)] py-27.5 text-center"
      id="celebration"
    >
      <span className="text-[10px] font-bold tracking-[0.23em] text-[#9a7b43]">
        THE CELEBRATION
      </span>

      <h2 className="my-5.5 font-display text-[clamp(42px,6vw,66px)] font-medium leading-[1.03] text-wine">
        The day we gather
        <br />
        <em className="font-normal text-[#9a7b43]">to celebrate.</em>
      </h2>

      <div className="my-10.5 flex flex-wrap justify-center gap-3.5">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div
            key={unit}
            className="min-w-26.25 border border-[#d2c19c] bg-[#fbf8f2] px-3.5 py-4.75"
          >
            <strong className="block font-display text-[45px] font-medium text-wine">
              {String(value).padStart(2, "0")}
            </strong>

            <span className="text-[9px] uppercase tracking-[0.15em] text-[#8d7951]">
              {unit}
            </span>
          </div>
        ))}
      </div>

      <div className="my-11.25 flex flex-wrap justify-center gap-11.25">
        <div className="flex items-center gap-3 text-left text-[#b99a55]">
          <CalendarDays size={20} />

          <span>
            <b className="block text-[9px] tracking-widest text-[#4c4338]">
              THURSDAY, 3RD DECEMBER 2026
            </b>
            <small className="mt-1.25 block text-[11px] text-[#8b8174]">
              Save the date
            </small>
          </span>
        </div>

        <div className="flex items-center gap-3 text-left text-[#b99a55]">
          <Clock3 size={20} />

          <span>
            <b className="block text-[9px] tracking-widest text-[#4c4338]">
              5:00 P.M.
            </b>
            <small className="mt-1.25 block text-[11px] text-[#8b8174]">
              We look forward to welcoming you
            </small>
          </span>
        </div>

        <div className="flex items-center gap-3 text-left text-[#b99a55]">
          <MapPin size={20} />

          <span>
            <b className="block text-[9px] tracking-widest text-[#4c4338]">
              THE MEETING POINT
            </b>
            <small className="mt-1.25 block text-[11px] text-[#8b8174]">
              Gudu, Abuja
            </small>
          </span>
        </div>
      </div>

      <button
        onClick={() => setActiveModal("rsvp")}
        className="inline-flex items-center justify-center gap-3 bg-wine px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-wine-dark"
      >
        Confirm Your Attendance
        <ArrowRight size={16} />
      </button>
    </section>
  );
}
