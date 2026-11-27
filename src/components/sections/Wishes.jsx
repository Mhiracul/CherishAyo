import { Send } from "lucide-react";

export default function Wishes({ wish, setWish, submitDemo }) {
  return (
    <section
      className="bg-ivory px-[max(7vw,24px)] py-27.5 text-center max-[760px]:py-19.5"
      id="wishes"
    >
      <span className="text-[10px] font-bold tracking-[0.23em] text-[#9a7b43]">
        WORDS THAT WILL BE TREASURED
      </span>

      <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none text-wine">
        The Wall <em>of Love.</em>
      </h2>

      <p className="mx-auto mt-5 max-w-137.5 text-sm leading-[1.9] text-[#776e61]">
        Leave a message that he can return to, long after the candles have been
        blown out.
      </p>

      <form
        className="mx-auto mt-10 flex max-w-150 flex-col gap-5 text-left"
        onSubmit={(e) => {
          e.preventDefault();
          submitDemo("Birthday wishes");
        }}
      >
        <label className="flex flex-col gap-2 text-xs font-semibold text-[#4c4338]">
          Your name
          <input
            required
            value={wish.name}
            onChange={(e) => setWish({ ...wish, name: e.target.value })}
            placeholder="How should we identify you?"
            className="w-full border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm font-normal text-ink outline-none placeholder:text-[#a49a8c] focus:border-[#b99a55]"
          />
        </label>

        <label className="flex flex-col gap-2 text-xs font-semibold text-[#4c4338]">
          Your message
          <textarea
            required
            rows="4"
            value={wish.message}
            onChange={(e) => setWish({ ...wish, message: e.target.value })}
            placeholder="A lesson I've learnt from you, a favourite memory, or a birthday wish..."
            className="w-full resize-y border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm font-normal text-ink outline-none placeholder:text-[#a49a8c] focus:border-[#b99a55]"
          />
        </label>

        <button
          className="inline-flex items-center justify-center gap-3 bg-wine px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-wine-dark"
          type="submit"
        >
          Submit Your Wish
          <Send size={15} />
        </button>

        <small className="text-center text-[11px] text-[#8b8174]">
          Messages are reviewed before appearing publicly.
        </small>
      </form>
    </section>
  );
}
