import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  RefreshCw,
  Search,
  Users,
  CheckCircle,
  XCircle,
  Trash2,
} from "lucide-react";

export default function RSVPs() {
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const fetchRSVPs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("rsvps")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setRsvps(data || []);
    } catch (error) {
      console.error("Unable to fetch RSVPs:", error);
      setError(error.message || "Unable to load RSVPs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRSVPs();
  }, [fetchRSVPs]);

  const confirmed = rsvps.filter((rsvp) => rsvp.attending === true).length;
  const declined = rsvps.filter((rsvp) => rsvp.attending === false).length;

  const filteredRSVPs = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return rsvps;

    return rsvps.filter((rsvp) => {
      const name = (rsvp.full_name || "").toLowerCase();
      const phone = (rsvp.phone || "").toLowerCase();

      return name.includes(term) || phone.includes(term);
    });
  }, [rsvps, search]);

  const deleteRSVP = async (rsvp) => {
    const confirmed = window.confirm(
      `Delete the RSVP from ${rsvp.full_name || "this guest"}? This cannot be undone.`,
    );

    if (!confirmed) return;

    setProcessingId(rsvp.id);
    setError("");

    try {
      const { error } = await supabase.from("rsvps").delete().eq("id", rsvp.id);

      if (error) throw error;

      setRsvps((current) => current.filter((item) => item.id !== rsvp.id));
    } catch (error) {
      console.error("Unable to delete RSVP:", error);
      setError(error.message || "Unable to delete RSVP.");
    } finally {
      setProcessingId(null);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#b99a55]">
            GUEST MANAGEMENT
          </span>

          <h2 className="mt-2 font-display text-3xl text-wine">
            RSVP Management
          </h2>

          <p className="mt-2 text-sm text-[#776e61]">
            View and manage guest responses for the celebration.
          </p>
        </div>

        <button
          onClick={fetchRSVPs}
          disabled={loading}
          className="inline-flex items-center gap-2 border border-[#b99a55] px-4 py-3 text-xs font-semibold text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-[#b99a55]/30 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#776e61]">Total Responses</span>
            <Users size={18} className="text-[#b99a55]" />
          </div>

          <p className="mt-3 font-display text-3xl text-wine">{rsvps.length}</p>
        </div>

        <div className="border border-green-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#776e61]">Attending</span>
            <CheckCircle size={18} className="text-green-600" />
          </div>

          <p className="mt-3 font-display text-3xl text-green-700">
            {confirmed}
          </p>
        </div>

        <div className="border border-red-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#776e61]">Unable to Attend</span>
            <XCircle size={18} className="text-red-600" />
          </div>

          <p className="mt-3 font-display text-3xl text-red-700">{declined}</p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Search */}
      <div className="mb-6 flex items-center gap-3 border border-[#b99a55]/30 bg-white px-4 py-3">
        <Search size={17} className="text-[#776e61]" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guest name or phone number..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-[#a49a8d]"
        />
      </div>

      {/* Guest list */}
      {loading ? (
        <p className="py-12 text-center text-sm text-[#776e61]">
          Loading RSVPs...
        </p>
      ) : filteredRSVPs.length === 0 ? (
        <div className="border border-[#b99a55]/30 bg-white px-6 py-16 text-center">
          <Users size={32} className="mx-auto text-[#b99a55]" />

          <h3 className="mt-4 font-display text-2xl text-wine">
            {search ? "No matching guests" : "No RSVPs yet"}
          </h3>

          <p className="mt-2 text-sm text-[#776e61]">
            {search
              ? "Try searching with another name or phone number."
              : "Guest responses will appear here when submitted."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRSVPs.map((rsvp) => (
            <article
              key={rsvp.id}
              className="border border-[#b99a55]/30 bg-white p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-wine">
                    {rsvp.full_name}
                  </h3>

                  <p className="mt-2 text-sm text-[#776e61]">
                    {rsvp.phone || "No phone number"}
                  </p>

                  <p className="mt-2 text-xs text-[#a49a8d]">
                    Submitted: {formatDate(rsvp.created_at)}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    rsvp.attending
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {rsvp.attending ? "Attending" : "Declined"}
                </span>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  onClick={() => deleteRSVP(rsvp)}
                  disabled={processingId === rsvp.id}
                  className="inline-flex items-center gap-2 border border-[#d8cec0] px-4 py-3 text-xs font-semibold text-[#776e61] transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                >
                  <Trash2 size={15} />
                  {processingId === rsvp.id ? "Deleting..." : "Delete RSVP"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
