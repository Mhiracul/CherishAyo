import { useEffect, useState } from "react";
import { HeartHandshake } from "lucide-react";
import { supabase } from "../../lib/supabase";

const PAGE_SIZE = 2;

export default function PrayerSection({ setActiveModal }) {
  const [approvedPrayers, setApprovedPrayers] = useState([]);
  const [loadingPrayers, setLoadingPrayers] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    const fetchApprovedPrayers = async () => {
      setLoadingPrayers(true);

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE;

      const { data, error } = await supabase
        .from("prayers")
        .select("id, full_name, prayer, created_at")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .range(from, to);

      if (error) {
        console.error("Could not load approved prayers:", error);
        setApprovedPrayers([]);
        setHasNextPage(false);
      } else {
        const prayers = data || [];

        setApprovedPrayers(prayers.slice(0, PAGE_SIZE));
        setHasNextPage(prayers.length > PAGE_SIZE);
      }

      setLoadingPrayers(false);
    };

    fetchApprovedPrayers();
  }, [currentPage]);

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

      {loadingPrayers ? (
        <p className="mt-12 text-sm text-[#776e61]">Loading prayers...</p>
      ) : approvedPrayers.length > 0 ? (
        <>
          <div className="mx-auto mt-16 grid max-w-5xl gap-5 text-left sm:grid-cols-1 lg:grid-cols-2">
            {approvedPrayers.map((item) => (
              <article
                key={item.id}
                className="border border-[#d2c19c] bg-[#f7f2e9] p-7"
              >
                <span className="font-display text-3xl text-[#b99a55]">“</span>

                <p className="mt-2 text-sm leading-[1.9] text-[#776e61]">
                  {item.prayer}
                </p>

                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.15em] text-wine">
                  {item.full_name || "A Well-Wisher"}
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

            <span className="text-xs text-[#776e61]">Page {currentPage}</span>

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
        <p className="mt-12 text-sm text-[#776e61]">
          Your prayers and blessings will appear here.
        </p>
      )}
    </section>
  );
}
