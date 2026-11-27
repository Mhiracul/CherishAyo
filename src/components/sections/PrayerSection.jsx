import { HeartHandshake } from "lucide-react";

export default function PrayerSection({ setActiveModal }) {
  return (
    <section className="bg-[#eee6da] px-[max(7vw,24px)] py-27.5 text-center max-[760px]:py-19.5">
      <span className="text-[10px] font-bold tracking-[0.23em] text-[#9a7b43]">
        BLESSINGS FOR THE NEXT CHAPTER
      </span>

      <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none text-wine">
        The Prayer <em>Room.</em>
      </h2>

      <p className="mx-auto mt-5 max-w-137.5 text-sm leading-[1.9] text-[#776e61]">
        Leave a prayer, a Scripture or a blessing for the years ahead. May the
        next chapter be filled with even greater grace.
      </p>

      <button
        className="mt-8 inline-flex items-center justify-center gap-3 border border-[#b99a55] bg-transparent px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-wine transition duration-300 hover:-translate-y-0.5 hover:bg-wine hover:text-white"
        onClick={() => setActiveModal("prayer")}
      >
        Leave a Prayer
        <HeartHandshake size={16} />
      </button>
    </section>
  );
}
