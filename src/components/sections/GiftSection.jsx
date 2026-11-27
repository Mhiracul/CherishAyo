import { Gift, ArrowRight } from "lucide-react";

export default function GiftSection({
  giftAmount,
  setGiftAmount,
  customGift,
  setCustomGift,
  giftName,
  setGiftName,
  giftMessage,
  setGiftMessage,
  submitDemo,
}) {
  const amounts = ["10000", "25000", "50000", "100000", "250000", "500000"];

  return (
    <section
      className="bg-wine-dark px-[max(7vw,24px)] py-27.5 text-center text-white max-[760px]:py-19.5"
      id="gift"
    >
      <div className="mx-auto mb-8 flex h-22.5 w-22.5 flex-col items-center justify-center rounded-full border border-[#b99a55] text-champagne">
        <Gift size={32} />
        <span className="mt-2 text-[8px] tracking-[0.2em]">WITH LOVE</span>
      </div>

      <span className="text-[10px] font-bold tracking-[0.23em] text-[#dfc58e]">
        A TOKEN OF LOVE &amp; APPRECIATION
      </span>

      <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none text-white">
        A Gift <em className="text-champagne">of Love.</em>
      </h2>

      <p className="mx-auto mt-5 max-w-162.5 text-sm leading-[1.9] text-[#dfd0c4]">
        Your presence is a gift. Your prayers are a blessing. If you would also
        love to honour Reverend Cherish and his wife with a monetary gift, you
        are welcome to do so.
      </p>

      <div className="mx-auto mt-12 max-w-162.5 border border-[#b99a5570] bg-ivory p-8 text-left text-ink max-[760px]:p-5">
        <span className="block text-center text-[10px] font-bold tracking-[0.2em] text-[#94743b]">
          CHOOSE YOUR GIFT
        </span>

        <div className="mt-7 grid grid-cols-3 gap-3 max-[480px]:grid-cols-2">
          {amounts.map((amount) => (
            <button
              type="button"
              key={amount}
              className={`border px-3 py-4 text-sm transition ${
                giftAmount === amount
                  ? "border-wine bg-wine text-white"
                  : "border-[#d2c19c] bg-[#fbf8f2] text-wine hover:border-wine"
              }`}
              onClick={() => {
                setGiftAmount(amount);
                setCustomGift("");
              }}
            >
              ₦{Number(amount).toLocaleString("en-NG")}
            </button>
          ))}
        </div>

        <label className="mt-7 flex flex-col gap-2 text-xs font-semibold text-[#4c4338]">
          Or enter a custom amount
          <input
            type="number"
            min="100"
            value={customGift}
            onChange={(e) => {
              setCustomGift(e.target.value);
              setGiftAmount("");
            }}
            placeholder="Enter amount in naira"
            className="w-full border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm font-normal text-ink outline-none focus:border-[#b99a55]"
          />
        </label>

        <div className="mt-5 grid grid-cols-1 gap-4">
          <input
            value={giftName}
            onChange={(e) => setGiftName(e.target.value)}
            placeholder="Your name (optional)"
            className="w-full border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm outline-none focus:border-[#b99a55]"
          />

          <input
            value={giftMessage}
            onChange={(e) => setGiftMessage(e.target.value)}
            placeholder="A personal note (optional)"
            className="w-full border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm outline-none focus:border-[#b99a55]"
          />
        </div>

        <button
          className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-wine px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-wine-dark"
          type="button"
          onClick={() => submitDemo("Gift payment")}
        >
          Continue to Secure Gift
          <ArrowRight size={16} />
        </button>

        <small className="mt-4 block text-center text-[10px] leading-6 text-[#8b8174]">
          Secure payment integration will be connected before launch. Your gift
          amount will not be displayed publicly.
        </small>
      </div>
    </section>
  );
}
