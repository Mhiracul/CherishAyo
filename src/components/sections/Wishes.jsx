import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { supabase } from "../../lib/supabase";

const PAGE_SIZE = 2;

export default function Wishes({ wish, setWish, submitDemo }) {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [approvedWishes, setApprovedWishes] = useState([]);
  const [loadingWishes, setLoadingWishes] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    const fetchApprovedWishes = async () => {
      setLoadingWishes(true);

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE;

      const { data, error } = await supabase
        .from("wishes")
        .select("id, full_name, message, created_at")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .range(from, to);

      if (error) {
        console.error("Could not load approved wishes:", error);
        setApprovedWishes([]);
        setHasNextPage(false);
      } else {
        const wishes = data || [];

        setApprovedWishes(wishes.slice(0, PAGE_SIZE));
        setHasNextPage(wishes.length > PAGE_SIZE);
      }

      setLoadingWishes(false);
    };

    fetchApprovedWishes();
  }, [currentPage]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!wish.name.trim() || !wish.message.trim()) {
      setError("Please enter your name and message.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess(false);

      const { error: submitError } = await supabase.from("wishes").insert({
        full_name: wish.name.trim(),
        message: wish.message.trim(),
        status: "pending",
      });

      if (submitError) throw submitError;

      setSuccess(true);
      setWish({ name: "", message: "" });
    } catch (err) {
      console.error("Wish submission failed:", err);
      setError(err.message || "Unable to submit your wish. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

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
        onSubmit={handleSubmit}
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

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="text-sm text-green-700">
            Thank you! Your wish has been received and is awaiting approval.
          </p>
        )}

        <button
          className="inline-flex items-center justify-center gap-3 bg-wine px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-wine-dark disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Your Wish"}
          <Send size={15} />
        </button>

        <small className="text-center text-[11px] text-[#8b8174]">
          Messages are reviewed before appearing publicly.
        </small>
      </form>

      <div className="mx-auto mt-16 max-w-5xl">
        {loadingWishes ? (
          <p className="text-sm text-[#8b8174]">Loading wishes...</p>
        ) : approvedWishes.length > 0 ? (
          <>
            <div className="grid gap-5 text-left sm:grid-cols-2">
              {approvedWishes.map((item) => (
                <article
                  key={item.id}
                  className="border border-[#d2c19c] bg-[#fbf8f2] p-6"
                >
                  <p className="text-sm leading-[1.9] text-[#776e61]">
                    “{item.message}”
                  </p>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-wine">
                    {item.full_name}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
                className="border border-[#b99a55] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-wine transition hover:bg-wine hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-xs text-[#8b8174]">Page {currentPage}</span>

              <button
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={!hasNextPage}
                className="border border-[#b99a55] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-wine transition hover:bg-wine hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm text-[#8b8174]">
            Your wishes will appear here once they have been approved.
          </p>
        )}
      </div>
    </section>
  );
}
