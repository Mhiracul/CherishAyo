import { Mic, Headphones } from "lucide-react";

export default function Voices({ setActiveModal }) {
  return (
    <section
      id="voices"
      className="grid grid-cols-1 items-center gap-[7vw] bg-wine-dark px-[max(7vw,24px)] py-27.5 text-white md:grid-cols-[1.1fr_0.9fr]"
    >
      <div>
        <span className="text-[10px] font-bold tracking-[0.23em] text-[#dfc58e]">
          40 VOICES · ONE REMARKABLE LIFE
        </span>

        <h2 className="my-5.75 font-display text-[clamp(43px,6vw,66px)] font-medium leading-[0.98] text-white">
          Let him hear
          <br />
          <em className="font-normal text-champagne">
            what words alone cannot say.
          </em>
        </h2>

        <p className="mb-7.5 max-w-117.5 text-sm leading-[1.9] text-[#dfd0c4]">
          Some things are best expressed in your own voice. Record a short
          birthday message, share a memory or speak a blessing over his next
          chapter.
        </p>

        <button
          onClick={() => setActiveModal("voice")}
          className="inline-flex items-center justify-center gap-3 bg-[#b99a55] px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-[#251e15] transition duration-300 hover:-translate-y-0.5 hover:bg-[#d0b36d]"
        >
          Record Your Voice
          <Mic size={16} />
        </button>
      </div>

      <div className="border border-[#b99a5570] px-6.25 py-13.75 text-center">
        <div className="mx-auto mb-8.75 grid h-25 w-25 place-items-center rounded-full border border-[#b99a55] text-[#dfc58e]">
          <Headphones size={42} />
        </div>

        <div className="flex h-21.25 items-center justify-center gap-1">
          {Array.from({ length: 34 }, (_, i) => (
            <i
              key={i}
              className="w-0.75 rounded-[5px] bg-[#d3b46f] opacity-[0.85]"
              style={{
                height: `${18 + ((i * 17) % 58)}px`,
              }}
            />
          ))}
        </div>

        <span className="mt-7 block text-[8px] tracking-[0.2em] text-[#d9c69c]">
          YOUR VOICE IS PART OF THE STORY
        </span>
      </div>
    </section>
  );
}
