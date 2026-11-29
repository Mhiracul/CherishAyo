import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  RefreshCw,
  Search,
  CheckCircle,
  XCircle,
  Trash2,
  FileText,
  Eye,
} from "lucide-react";

export default function GiftSubmissions() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openingReceipt, setOpeningReceipt] = useState(null);

  const fetchGifts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("gift_submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Could not load gift submissions:", error);
    } else {
      setGifts(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchGifts();
  }, []);

  const viewReceipt = async (gift) => {
    if (!gift.receipt_path) {
      alert("No receipt was uploaded for this submission.");
      return;
    }

    try {
      setOpeningReceipt(gift.id);

      const { data, error } = await supabase.storage
        .from("gift-receipts")
        .createSignedUrl(gift.receipt_path, 300);

      if (error) throw error;

      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Could not open receipt:", err);
      alert("Unable to open this receipt. Please try again.");
    } finally {
      setOpeningReceipt(null);
    }
  };

  const updateStatus = async (id, status) => {
    const { error } = await supabase
      .from("gift_submissions")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert("Unable to update gift status.");
      console.error(error);
      return;
    }

    fetchGifts();
  };

  const deleteGift = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this gift submission and its receipt?",
      )
    ) {
      return;
    }

    const gift = gifts.find((item) => item.id === id);

    try {
      // Delete the receipt from private Supabase Storage first
      if (gift?.receipt_path) {
        const { error: storageError } = await supabase.storage
          .from("gift-receipts")
          .remove([gift.receipt_path]);

        if (storageError) throw storageError;
      }

      // Delete the gift submission from the database
      const { error: databaseError } = await supabase
        .from("gift_submissions")
        .delete()
        .eq("id", id);

      if (databaseError) throw databaseError;

      await fetchGifts();
    } catch (error) {
      console.error("Could not delete gift submission:", error);
      alert(
        "Unable to completely delete this gift submission. Please try again.",
      );
    }
  };

  const filteredGifts = useMemo(() => {
    return gifts.filter((gift) => {
      const matchesSearch = [gift.full_name, gift.message]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === "all" || gift.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [gifts, search, filter]);

  const totalAmount = gifts.reduce(
    (sum, gift) => sum + Number(gift.amount || 0),
    0,
  );

  const verifiedAmount = gifts
    .filter((gift) => gift.status === "verified")
    .reduce((sum, gift) => sum + Number(gift.amount || 0), 0);

  const formatCurrency = (amount) =>
    `₦${Number(amount).toLocaleString("en-NG")}`;

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.23em] text-[#b99a55]">
            CONTRIBUTIONS
          </span>
          <h2 className="mt-2 font-display text-3xl text-wine">
            Gift Submissions
          </h2>
          <p className="mt-2 text-sm text-[#776e61]">
            Review and verify birthday gift transfers.
          </p>
        </div>

        <button
          onClick={fetchGifts}
          disabled={loading}
          className="inline-flex items-center gap-2 border border-wine px-4 py-3 text-xs font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="border border-[#b99a55]/30 bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
            Total Submissions
          </p>
          <p className="mt-4 font-display text-4xl text-wine">{gifts.length}</p>
        </div>

        <div className="border border-[#b99a55]/30 bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
            Total Submitted
          </p>
          <p className="mt-4 font-display text-3xl text-wine">
            {formatCurrency(totalAmount)}
          </p>
        </div>

        <div className="border border-[#b99a55]/30 bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
            Verified Gifts
          </p>
          <p className="mt-4 font-display text-3xl text-wine">
            {formatCurrency(verifiedAmount)}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b8174]"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contributor name or message..."
            className="w-full border border-[#d2c19c] bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#b99a55]"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-[#d2c19c] bg-white px-4 py-3.5 text-sm text-wine outline-none focus:border-[#b99a55]"
        >
          <option value="all">All submissions</option>
          <option value="pending">Pending</option>
          <option value="verified">Verified</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="mt-6 space-y-4">
        {loading ? (
          <p className="py-12 text-center text-sm text-[#776e61]">
            Loading gift submissions...
          </p>
        ) : filteredGifts.length === 0 ? (
          <div className="border border-[#b99a55]/30 bg-white p-10 text-center">
            <p className="font-display text-2xl text-wine">
              No gift submissions found
            </p>
            <p className="mt-2 text-sm text-[#776e61]">
              Submissions will appear here when guests submit their gift
              details.
            </p>
          </div>
        ) : (
          filteredGifts.map((gift) => (
            <article
              key={gift.id}
              className="border border-[#b99a55]/30 bg-white p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-wine">
                    {gift.full_name}
                  </h3>
                  <p className="mt-1 text-xs text-[#8b8174]">
                    {formatDate(gift.created_at)}
                  </p>
                </div>

                <span
                  className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider ${
                    gift.status === "verified"
                      ? "bg-green-100 text-green-800"
                      : gift.status === "rejected"
                        ? "bg-red-100 text-red-800"
                        : "bg-[#f5eddc] text-[#94743b]"
                  }`}
                >
                  {gift.status}
                </span>
              </div>

              <p className="mt-5 font-display text-3xl text-wine">
                {formatCurrency(gift.amount)}
              </p>

              <div className="mt-5 space-y-2 text-sm text-[#776e61]">
                {gift.message && (
                  <p>
                    <strong className="text-ink">Message:</strong>{" "}
                    {gift.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                {gift.receipt_path ? (
                  <button
                    onClick={() => viewReceipt(gift)}
                    disabled={openingReceipt === gift.id}
                    className="inline-flex items-center gap-2 border border-wine px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
                  >
                    {gift.receipt_path.toLowerCase().endsWith(".pdf") ? (
                      <FileText size={15} />
                    ) : (
                      <Eye size={15} />
                    )}
                    {openingReceipt === gift.id ? "Opening..." : "View Receipt"}
                  </button>
                ) : (
                  <p className="text-xs text-[#8b8174]">
                    No receipt attached to this submission.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#b99a55]/20 pt-5">
                {gift.status !== "verified" && (
                  <button
                    onClick={() => updateStatus(gift.id, "verified")}
                    className="inline-flex items-center gap-2 bg-wine px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-wine-dark"
                  >
                    <CheckCircle size={15} />
                    Verify Payment
                  </button>
                )}

                {gift.status !== "rejected" && (
                  <button
                    onClick={() => updateStatus(gift.id, "rejected")}
                    className="inline-flex items-center gap-2 border border-[#b99a55] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-wine transition hover:bg-[#f5eddc]"
                  >
                    <XCircle size={15} />
                    Reject
                  </button>
                )}

                <button
                  onClick={() => deleteGift(gift.id)}
                  className="inline-flex items-center gap-2 border border-red-200 px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-red-700 transition hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
