import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  RefreshCw,
  Search,
  HeartHandshake,
  CheckCircle,
  XCircle,
  Trash2,
} from "lucide-react";

export default function Prayers() {
  const [prayers, setPrayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [processingId, setProcessingId] = useState(null);

  const fetchPrayers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("prayers")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setPrayers(data || []);
    } catch (error) {
      console.error("Unable to fetch prayers:", error);
      setError(error.message || "Unable to load prayers.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrayers();
  }, [fetchPrayers]);

  const pendingCount = prayers.filter(
    (prayer) => prayer.status === "pending",
  ).length;

  const approvedCount = prayers.filter(
    (prayer) => prayer.status === "approved",
  ).length;

  const rejectedCount = prayers.filter(
    (prayer) => prayer.status === "rejected",
  ).length;

  const filteredPrayers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return prayers.filter((prayer) => {
      const matchesStatus = filter === "all" || prayer.status === filter;

      const name = (prayer.full_name || "Anonymous").toLowerCase();
      const message = (prayer.prayer || "").toLowerCase();

      const matchesSearch =
        !term || name.includes(term) || message.includes(term);

      return matchesStatus && matchesSearch;
    });
  }, [prayers, filter, search]);

  const updateStatus = async (id, status) => {
    setProcessingId(id);
    setError("");

    try {
      const { error } = await supabase
        .from("prayers")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      setPrayers((current) =>
        current.map((prayer) =>
          prayer.id === id ? { ...prayer, status } : prayer,
        ),
      );
    } catch (error) {
      console.error("Unable to update prayer:", error);
      setError(error.message || "Unable to update prayer.");
    } finally {
      setProcessingId(null);
    }
  };

  const deletePrayer = async (prayer) => {
    const confirmed = window.confirm(
      `Permanently delete this prayer from ${prayer.full_name || "Anonymous"}?`,
    );

    if (!confirmed) return;

    setProcessingId(prayer.id);
    setError("");

    try {
      const { error } = await supabase
        .from("prayers")
        .delete()
        .eq("id", prayer.id);

      if (error) throw error;

      setPrayers((current) => current.filter((item) => item.id !== prayer.id));
    } catch (error) {
      console.error("Unable to delete prayer:", error);
      setError(error.message || "Unable to delete prayer.");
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
            GUEST BLESSINGS
          </span>

          <h2 className="mt-2 font-display text-3xl text-wine">
            Prayers Management
          </h2>

          <p className="mt-2 text-sm text-[#776e61]">
            Review, approve and manage submitted prayers.
          </p>
        </div>

        <button
          onClick={fetchPrayers}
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
            <HeartHandshake size={18} className="text-amber-600" />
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
          placeholder="Search by guest name or prayer..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-[#a49a8d]"
        />
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { value: "all", label: "All Prayers" },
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

      {/* Prayers */}
      {loading ? (
        <p className="py-12 text-center text-sm text-[#776e61]">
          Loading prayers...
        </p>
      ) : filteredPrayers.length === 0 ? (
        <div className="border border-[#b99a55]/30 bg-white px-6 py-16 text-center">
          <HeartHandshake size={32} className="mx-auto text-[#b99a55]" />

          <h3 className="mt-4 font-display text-2xl text-wine">
            No prayers found
          </h3>

          <p className="mt-2 text-sm text-[#776e61]">
            {search || filter !== "all"
              ? "Try changing your search or filter."
              : "Guest prayers will appear here when submitted."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPrayers.map((prayer) => (
            <article
              key={prayer.id}
              className="border border-[#b99a55]/30 bg-white p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-wine">
                    {prayer.full_name || "Anonymous"}
                  </h3>

                  <p className="mt-1 text-xs text-[#a49a8d]">
                    {formatDate(prayer.created_at)}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    statusStyle[prayer.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {prayer.status}
                </span>
              </div>

              <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-[#776e61]">
                {prayer.prayer}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => updateStatus(prayer.id, "approved")}
                  disabled={
                    processingId === prayer.id || prayer.status === "approved"
                  }
                  className="inline-flex items-center gap-2 border border-green-200 px-4 py-3 text-xs font-semibold text-green-700 transition hover:bg-green-50 disabled:opacity-40"
                >
                  <CheckCircle size={15} />
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(prayer.id, "rejected")}
                  disabled={
                    processingId === prayer.id || prayer.status === "rejected"
                  }
                  className="inline-flex items-center gap-2 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-40"
                >
                  <XCircle size={15} />
                  Reject
                </button>

                <button
                  onClick={() => deletePrayer(prayer)}
                  disabled={processingId === prayer.id}
                  className="inline-flex items-center gap-2 border border-[#d8cec0] px-4 py-3 text-xs font-semibold text-[#776e61] transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>

              {processingId === prayer.id && (
                <p className="mt-3 text-xs text-[#776e61]">Processing...</p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
