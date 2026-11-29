import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Mic,
  Users,
  Heart,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import AdminLogin from "./AdminLogin";
import VoiceMessages from "./pages/VoicesMessages";
import RSVPs from "./pages/RSVPs";
import Wishes from "./pages/Wishes";
import Prayers from "./pages/Prayers";
import GiftSubmissions from "./pages/GiftSubmissions";

export default function AdminApp() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");
  const [stats, setStats] = useState({
    rsvps: { total: 0, attending: 0, declined: 0 },
    voices: { total: 0, pending: 0 },
    wishes: { total: 0, pending: 0, approved: 0 },
    prayers: { total: 0, pending: 0, approved: 0 },
    gifts: { total: 0, pending: 0, verified: 0 },
  });

  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const checkAdmin = async (session) => {
      const currentUser = session?.user;

      if (!currentUser) {
        if (active) {
          setUser(null);
          setChecking(false);
        }
        return;
      }

      const { data: admin, error } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", currentUser.id)
        .maybeSingle();

      if (!active) return;

      if (error || !admin) {
        await supabase.auth.signOut();
        setUser(null);
      } else {
        setUser(currentUser);
      }

      setChecking(false);
    };

    supabase.auth.getSession().then(({ data }) => {
      checkAdmin(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      checkAdmin(session);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (user) {
      fetchDashboardCounts();
    }
  }, [user]);

  const fetchDashboardCounts = async () => {
    setStatsLoading(true);

    try {
      const countRows = async (table, column, value) => {
        let query = supabase
          .from(table)
          .select("*", { count: "exact", head: true });

        if (column) {
          query = query.eq(column, value);
        }

        const { count, error } = await query;

        if (error) throw error;

        return count || 0;
      };

      const [
        rsvpTotal,
        attending,
        declined,
        voiceTotal,
        voicePending,
        wishTotal,
        wishPending,
        wishApproved,
        prayerTotal,
        prayerPending,
        prayerApproved,
        giftTotal,
        giftPending,
        giftVerified,
      ] = await Promise.all([
        countRows("rsvps"),
        countRows("rsvps", "attending", true),
        countRows("rsvps", "attending", false),

        countRows("voice_messages"),
        countRows("voice_messages", "status", "pending"),

        countRows("wishes"),
        countRows("wishes", "status", "pending"),
        countRows("wishes", "status", "approved"),

        countRows("prayers"),
        countRows("prayers", "status", "pending"),
        countRows("prayers", "status", "approved"),

        countRows("gift_submissions"),
        countRows("gift_submissions", "status", "pending"),
        countRows("gift_submissions", "status", "verified"),
      ]);

      setStats({
        rsvps: {
          total: rsvpTotal,
          attending,
          declined,
        },
        voices: {
          total: voiceTotal,
          pending: voicePending,
        },
        wishes: {
          total: wishTotal,
          pending: wishPending,
          approved: wishApproved,
        },
        prayers: {
          total: prayerTotal,
          pending: prayerPending,
          approved: prayerApproved,
        },
        gifts: {
          total: giftTotal,
          pending: giftPending,
          verified: giftVerified,
        },
      });
    } catch (error) {
      console.error("Dashboard statistics failed:", error);
    } finally {
      setStatsLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <p className="text-sm tracking-widest text-wine">
          VERIFYING ADMIN ACCESS...
        </p>
      </div>
    );
  }

  if (!user) {
    return <AdminLogin onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-ivory p-8">
      <div className="mx-auto max-w-6xl">
        {/* Existing Dashboard Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b99a55]/30 pb-6">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#b99a55]">
              40 YEARS OF GRACE
            </span>

            <h1 className="mt-2 font-display text-4xl text-wine">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#776e61]">Welcome, {user.email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="border border-wine px-5 py-3 text-xs font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-white"
          >
            Sign Out
          </button>
        </div>
        {/* Dashboard Navigation */}
        <div className="mt-8 flex flex-wrap gap-3 border-b border-[#b99a55]/30 pb-5">
          <button
            onClick={() => setActivePage("dashboard")}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition ${
              activePage === "dashboard"
                ? "bg-wine text-white"
                : "border border-wine text-wine hover:bg-wine hover:text-white"
            }`}
          >
            <LayoutDashboard size={16} />
            Overview
          </button>

          <button
            onClick={() => setActivePage("voices")}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition ${
              activePage === "voices"
                ? "bg-wine text-white"
                : "border border-wine text-wine hover:bg-wine hover:text-white"
            }`}
          >
            <Mic size={16} />
            Voice Messages
          </button>

          <button
            onClick={() => setActivePage("rsvps")}
            className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold transition ${
              activePage === "rsvps"
                ? "bg-wine text-white"
                : "border border-wine text-wine hover:bg-wine hover:text-white"
            }`}
          >
            <Users size={16} />
            RSVPs
          </button>

          <button
            onClick={() => setActivePage("wishes")}
            className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold transition ${
              activePage === "wishes"
                ? "bg-wine text-white"
                : "border border-wine text-wine hover:bg-wine hover:text-white"
            }`}
          >
            <Heart size={16} />
            Wishes
          </button>

          <button
            onClick={() => setActivePage("prayers")}
            className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold transition ${
              activePage === "prayers"
                ? "bg-wine text-white"
                : "border border-wine text-wine hover:bg-wine hover:text-white"
            }`}
          >
            <Heart size={16} />
            Prayers
          </button>
          <button
            onClick={() => setActivePage("gifts")}
            className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold transition ${
              activePage === "gifts"
                ? "bg-wine text-white"
                : "border border-wine text-wine hover:bg-wine hover:text-white"
            }`}
          >
            <Wallet size={16} />
            Gift Submissions
          </button>
        </div>
        {/* Dashboard Overview */}
        {activePage === "dashboard" && (
          <>
            <div className="mt-10 border border-[#b99a55]/30 bg-white p-8">
              <h2 className="font-display text-2xl text-wine">
                Welcome to your admin space
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#776e61]">
                Manage the submissions and contributions made to the 40 Years of
                Grace Legacy Experience.
              </p>
            </div>
            <div className="mt-8 flex justify-end">
              <button
                onClick={fetchDashboardCounts}
                disabled={statsLoading}
                className="inline-flex items-center gap-2 border border-wine px-5 py-3 text-xs font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={15}
                  className={statsLoading ? "animate-spin" : ""}
                />
                {statsLoading ? "Refreshing..." : "Refresh Statistics"}
              </button>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* RSVPs */}
              <div className="border border-[#b99a55]/30 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
                    Total RSVPs
                  </p>
                  <Users size={21} className="text-[#b99a55]" />
                </div>
                <p className="mt-5 font-display text-5xl text-wine">
                  {statsLoading ? "—" : stats.rsvps.total}
                </p>
                <p className="mt-3 text-xs text-[#776e61]">
                  {stats.rsvps.attending} attending · {stats.rsvps.declined}{" "}
                  declining
                </p>
              </div>

              {/* Voice Messages */}
              <div className="border border-[#b99a55]/30 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
                    Voice Messages
                  </p>
                  <Mic size={21} className="text-[#b99a55]" />
                </div>
                <p className="mt-5 font-display text-5xl text-wine">
                  {statsLoading ? "—" : stats.voices.total}
                </p>
                <p className="mt-3 text-xs text-[#776e61]">
                  {stats.voices.pending} pending review
                </p>
              </div>

              {/* Birthday Wishes */}
              <div className="border border-[#b99a55]/30 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
                    Birthday Wishes
                  </p>
                  <Heart size={21} className="text-[#b99a55]" />
                </div>
                <p className="mt-5 font-display text-5xl text-wine">
                  {statsLoading ? "—" : stats.wishes.total}
                </p>
                <p className="mt-3 text-xs text-[#776e61]">
                  {stats.wishes.pending} pending · {stats.wishes.approved}{" "}
                  approved
                </p>
              </div>

              {/* Prayers */}
              <div className="border border-[#b99a55]/30 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
                    Prayers
                  </p>
                  <Heart size={21} className="text-[#b99a55]" />
                </div>
                <p className="mt-5 font-display text-5xl text-wine">
                  {statsLoading ? "—" : stats.prayers.total}
                </p>
                <p className="mt-3 text-xs text-[#776e61]">
                  {stats.prayers.pending} pending · {stats.prayers.approved}{" "}
                  approved
                </p>
              </div>

              {/* Gift Submissions */}
              <div className="border border-[#b99a55]/30 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#776e61]">
                    Gift Submissions
                  </p>
                  <Heart size={21} className="text-[#b99a55]" />
                </div>
                <p className="mt-5 font-display text-5xl text-wine">
                  {statsLoading ? "—" : stats.gifts.total}
                </p>
                <p className="mt-3 text-xs text-[#776e61]">
                  {stats.gifts.pending} pending · {stats.gifts.verified}{" "}
                  verified
                </p>
              </div>
            </div>
          </>
        )}
        {/* Voice Messages Page */}
        {activePage === "voices" && <VoiceMessages />}
        {activePage === "rsvps" && <RSVPs />}
        {activePage === "wishes" && <Wishes />}
        {activePage === "prayers" && <Prayers />}{" "}
        {activePage === "gifts" && <GiftSubmissions />}
      </div>
    </div>
  );
}
