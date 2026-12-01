import { useState } from "react";
import { Gift, ArrowRight, Copy, Upload } from "lucide-react";
import { supabase } from "../../lib/supabase";

export default function GiftSection({
  giftAmount,
  setGiftAmount,
  customGift,
  setCustomGift,
  giftName,
  setGiftName,
  giftMessage,
  setGiftMessage,
}) {
  const amounts = ["50000", "100000", "250000", "500000", "1000000", "2000000"];

  const [receiptFile, setReceiptFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedAmount = Number(customGift || giftAmount);

  const handleReceiptChange = (event) => {
    const file = event.target.files?.[0];

    setError("");
    setReceiptFile(null);

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a JPG, PNG or PDF receipt.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Your receipt must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    setReceiptFile(file);
  };

  const submitGift = async (event) => {
    event.preventDefault();
    setError("");

    if (!selectedAmount || selectedAmount < 100) {
      setError("Please select or enter a valid gift amount.");
      return;
    }

    if (!receiptFile) {
      setError("Please upload your payment receipt.");
      return;
    }

    try {
      setSubmitting(true);

      const fileExtension =
        receiptFile.type === "application/pdf"
          ? "pdf"
          : receiptFile.type === "image/png"
            ? "png"
            : "jpg";

      const receiptPath = `public-submissions/${crypto.randomUUID()}.${fileExtension}`;

      // Upload receipt to the private Supabase bucket
      const { error: uploadError } = await supabase.storage
        .from("gift-receipts")
        .upload(receiptPath, receiptFile, {
          contentType: receiptFile.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Save gift submission and receipt path
      const { error: submissionError } = await supabase
        .from("gift_submissions")
        .insert({
          full_name: giftName.trim() || "Anonymous",
          amount: selectedAmount,
          receipt_path: receiptPath,
          message: giftMessage.trim() || null,
          status: "pending",
        });

      if (submissionError) throw submissionError;

      setSuccess(true);
      setReceiptFile(null);
    } catch (err) {
      console.error("Gift submission failed:", err);
      setError(
        err.message || "Unable to submit your gift details. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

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
        {success ? (
          <div className="py-8 text-center">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#94743b]">
              GIFT DETAILS RECEIVED
            </span>

            <h3 className="mt-4 font-display text-3xl text-wine">Thank You!</h3>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#776e61]">
              Your gift details and payment receipt have been submitted
              successfully. Your transfer will be reviewed and verified. Thank
              you for your kindness and generosity.
            </p>
          </div>
        ) : (
          <form onSubmit={submitGift}>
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

            <div className="mt-8 border border-[#d2c19c] bg-[#fbf8f2] p-6">
              <span className="block text-center text-[10px] font-bold tracking-[0.2em] text-[#94743b]">
                BANK TRANSFER DETAILS
              </span>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#776e61]">Bank</span>
                  <strong className="text-wine">FCMB</strong>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#776e61]">Account number</span>
                  <strong className="text-wine">1045654336</strong>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#776e61]">Account name</span>
                  <strong className="text-right text-wine">
                    Mabel Alamba Akudo
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigator.clipboard.writeText(
                    "FCMB\n1045654336\nMabel Alamba Akudo",
                  )
                }
                className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-wine px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-white"
              >
                <Copy size={14} />
                Copy Bank Details
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
              <input
                value={giftName}
                onChange={(e) => setGiftName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm outline-none focus:border-[#b99a55]"
              />

              <label className="flex flex-col gap-3 border border-[#d2c19c] bg-[#fbf8f2] p-4 text-sm text-[#776e61]">
                <span className="font-semibold text-[#4c4338]">
                  Upload payment receipt
                </span>

                <span className="text-xs leading-6">
                  Accepted formats: JPG, PNG or PDF. Maximum size: 5MB.
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  onChange={handleReceiptChange}
                  className="w-full text-xs"
                />

                {receiptFile && (
                  <span className="flex items-center gap-2 text-xs text-wine">
                    <Upload size={14} />
                    {receiptFile.name}
                  </span>
                )}
              </label>

              <input
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="A personal note (optional)"
                className="w-full border border-[#d2c19c] bg-[#fbf8f2] px-4 py-4 text-sm outline-none focus:border-[#b99a55]"
              />
            </div>

            {error && <p className="mt-4 text-sm text-red-700">{error}</p>}

            <button
              className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-wine px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-wine-dark disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Gift"}
              <ArrowRight size={16} />
            </button>

            <small className="mt-4 block text-center text-[10px] leading-6 text-[#8b8174]">
              Your receipt will be securely stored and reviewed before your
              transfer is marked as verified. Your gift amount will not be
              displayed publicly.
            </small>
          </form>
        )}
      </div>
    </section>
  );
}
