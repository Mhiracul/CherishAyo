import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  RefreshCw,
  Search,
  Heart,
  CheckCircle,
  XCircle,
  Trash2,
} from "lucide-react";

export default function Wishes() {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [processingId, setProcessingId] = useState(null);

  const fetchWishes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("wishes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setWishes(data || []);
    } catch (error) {
      console.error("Unable to fetch wishes:", error);
      setError(error.message || "Unable to load wishes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWishes();
  }, [fetchWishes]);

  const pendingCount = wishes.filter(
    (wish) => wish.status === "pending",
  ).length;

  const approvedCount = wishes.filter(
    (wish) => wish.status === "approved",
  ).length;

  const rejectedCount = wishes.filter(
    (wish) => wish.status === "rejected",
  ).length;

  const filteredWishes = useMemo(() => {
    const term = search.trim().toLowerCase();

    return wishes.filter((wish) => {
      const matchesStatus = filter === "all" || wish.status === filter;

      const name = (wish.full_name || "Anonymous").toLowerCase();
      const message = (wish.message || "").toLowerCase();

      const matchesSearch =
        !term || name.includes(term) || message.includes(term);

      return matchesStatus && matchesSearch;
    });
  }, [wishes, filter, search]);

  const updateStatus = async (id, status) => {
    setProcessingId(id);
    setError("");

    try {
      const { error } = await supabase
        .from("wishes")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      setWishes((current) =>
        current.map((wish) => (wish.id === id ? { ...wish, status } : wish)),
      );
    } catch (error) {
      console.error("Unable to update wish:", error);
      setError(error.message || "Unable to update wish.");
    } finally {
      setProcessingId(null);
    }
  };

  const deleteWish = async (wish) => {
    const confirmed = window.confirm(
      `Permanently delete this wish from ${wish.full_name || "Anonymous"}?`,
    );

    if (!confirmed) return;

    setProcessingId(wish.id);
    setError("");

    try {
      const { error } = await supabase
        .from("wishes")
        .delete()
        .eq("id", wish.id);

      if (error) throw error;

      setWishes((current) => current.filter((item) => item.id !== wish.id));
    } catch (error) {
      console.error("Unable to delete wish:", error);
      setError(error.message || "Unable to delete wish.");
    } finally {
      setProcessingId(null);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const statusStyle = {
    pending: "bg-amber-50 text-amber-700",
    approved: "bg-green-50 text-green-700",
    rejected: "bg-red-50 text-red-700",
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#b99a55]">
            GUEST MESSAGES
          </span>

          <h2 className="mt-2 font-display text-3xl text-wine">
            Wishes Management
          </h2>

          <p className="mt-2 text-sm text-[#776e61]">
            Review, approve and manage birthday wishes.
          </p>
        </div>

        <button
          onClick={fetchWishes}
          disabled={loading}
          className="inline-flex items-center gap-2 border border-[#b99a55] px-4 py-3 text-xs font-semibold text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-amber-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#776e61]">Pending</span>
            <Heart size={18} className="text-amber-600" />
          </div>

          <p className="mt-3 font-display text-3xl text-amber-700">
            {pendingCount}
          </p>
        </div>

        <div className="border border-green-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#776e61]">Approved</span>
            <CheckCircle size={18} className="text-green-600" />
          </div>

          <p className="mt-3 font-display text-3xl text-green-700">
            {approvedCount}
          </p>
        </div>

        <div className="border border-red-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#776e61]">Rejected</span>
            <XCircle size={18} className="text-red-600" />
          </div>

          <p className="mt-3 font-display text-3xl text-red-700">
            {rejectedCount}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 flex items-center gap-3 border border-[#b99a55]/30 bg-white px-4 py-3">
        <Search size={17} className="text-[#776e61]" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by guest name or message..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-[#a49a8d]"
        />
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { value: "all", label: "All Wishes" },
          { value: "pending", label: "Pending" },
          { value: "approved", label: "Approved" },
          { value: "rejected", label: "Rejected" },
        ].map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`px-4 py-2 text-xs font-semibold transition ${
              filter === item.value
                ? "bg-wine text-white"
                : "border border-[#b99a55]/50 text-wine hover:bg-wine hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Wishes */}
      {loading ? (
        <p className="py-12 text-center text-sm text-[#776e61]">
          Loading wishes...
        </p>
      ) : filteredWishes.length === 0 ? (
        <div className="border border-[#b99a55]/30 bg-white px-6 py-16 text-center">
          <Heart size={32} className="mx-auto text-[#b99a55]" />

          <h3 className="mt-4 font-display text-2xl text-wine">
            No wishes found
          </h3>

          <p className="mt-2 text-sm text-[#776e61]">
            {search || filter !== "all"
              ? "Try changing your search or filter."
              : "Guest wishes will appear here when submitted."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredWishes.map((wish) => (
            <article
              key={wish.id}
              className="border border-[#b99a55]/30 bg-white p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-wine">
                    {wish.full_name || "Anonymous"}
                  </h3>

                  <p className="mt-1 text-xs text-[#a49a8d]">
                    {formatDate(wish.created_at)}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    statusStyle[wish.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {wish.status}
                </span>
              </div>

              <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-[#776e61]">
                {wish.message}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => updateStatus(wish.id, "approved")}
                  disabled={
                    processingId === wish.id || wish.status === "approved"
                  }
                  className="inline-flex items-center gap-2 border border-green-200 px-4 py-3 text-xs font-semibold text-green-700 transition hover:bg-green-50 disabled:opacity-40"
                >
                  <CheckCircle size={15} />
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(wish.id, "rejected")}
                  disabled={
                    processingId === wish.id || wish.status === "rejected"
                  }
                  className="inline-flex items-center gap-2 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-40"
                >
                  <XCircle size={15} />
                  Reject
                </button>

                <button
                  onClick={() => deleteWish(wish)}
                  disabled={processingId === wish.id}
                  className="inline-flex items-center gap-2 border border-[#d8cec0] px-4 py-3 text-xs font-semibold text-[#776e61] transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>

              {processingId === wish.id && (
                <p className="mt-3 text-xs text-[#776e61]">Processing...</p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
