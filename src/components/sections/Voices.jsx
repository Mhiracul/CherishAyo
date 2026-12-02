import { useEffect, useState } from "react";
import { Mic, Headphones } from "lucide-react";
import { supabase } from "../../lib/supabase";

const PAGE_SIZE = 2;

export default function Voices({ setActiveModal }) {
  const [voices, setVoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    const fetchVoices = async () => {
      setLoading(true);
      setError("");

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE;

      try {
        const { data, error: fetchError } = await supabase
          .from("voice_messages")
          .select("id, full_name, message, audio_path, created_at")
          .eq("status", "approved")
          .order("created_at", { ascending: false })
          .range(from, to);

        if (fetchError) throw fetchError;

        const recordings = data || [];

        setHasNextPage(recordings.length > PAGE_SIZE);

        const visibleRecordings = recordings.slice(0, PAGE_SIZE);

        // Generate temporary playback URLs for each recording.
        const voicesWithUrls = await Promise.all(
          visibleRecordings.map(async (voice) => {
            const { data: urlData, error: urlError } = await supabase.storage
              .from("voice-recordings")
              .createSignedUrl(voice.audio_path, 60 * 60);

            if (urlError) {
              console.error(
                `Could not create audio URL for ${voice.id}:`,
                urlError,
              );
              return { ...voice, audioUrl: "" };
            }

            return {
              ...voice,
              audioUrl: urlData.signedUrl,
            };
          }),
        );

        setVoices(voicesWithUrls);
      } catch (err) {
        console.error("Could not load approved voice notes:", err);
        setError("Unable to load voice notes. Please try again later.");
        setVoices([]);
        setHasNextPage(false);
      } finally {
        setLoading(false);
      }
    };

    fetchVoices();
  }, [currentPage]);

  return (
    <section
      id="voices"
      className="grid grid-cols-1 items-center gap-[7vw] bg-wine-dark px-[max(7vw,24px)] py-27.5 text-white md:grid-cols-[1.1fr_0.9fr]"
    >
      <div>
        <span className="text-[10px] font-bold tracking-[0.23em] text-[#dfc58e]">
          40 VOICES · ONE REMARKABLE LIFE
        </span>

        <h2 className="my-5.75 font-display text-[clamp(43px,6vw,66px)] font-medium leading-[0.98] text-white">
          Let him hear
          <br />
          <em className="font-normal text-champagne">
            what words alone cannot say.
          </em>
        </h2>

        <p className="mb-7.5 max-w-117.5 text-sm leading-[1.9] text-[#dfd0c4]">
          Some things are best expressed in your own voice. Record a short
          birthday message, share a memory or speak a blessing over his next
          chapter.
        </p>

        <button
          onClick={() => setActiveModal("voice")}
          className="inline-flex items-center justify-center gap-3 bg-[#b99a55] px-5.75 py-3.75 text-[10px] font-bold uppercase tracking-[0.12em] text-[#251e15] transition duration-300 hover:-translate-y-0.5 hover:bg-[#d0b36d]"
        >
          Record Your Voice
          <Mic size={16} />
        </button>
      </div>

      <div className="border border-[#b99a5570] px-6.25 py-10 text-center">
        <div className="mx-auto mb-7 grid h-20 w-20 place-items-center rounded-full border border-[#b99a55] text-[#dfc58e]">
          <Headphones size={36} />
        </div>

        <span className="mb-6 block text-[9px] font-bold tracking-[0.2em] text-[#d9c69c]">
          LISTEN TO THEIR VOICES
        </span>

        {loading ? (
          <p className="py-8 text-sm text-[#dfd0c4]">Loading voice notes...</p>
        ) : error ? (
          <p role="alert" className="py-8 text-sm text-[#dfd0c4]">
            {error}
          </p>
        ) : voices.length > 0 ? (
          <>
            <div className="space-y-5 text-left">
              {voices.map((voice) => (
                <article
                  key={voice.id}
                  className="border border-[#b99a5570] bg-white/5 p-5"
                >
                  <p className="text-sm font-semibold text-[#dfc58e]">
                    {voice.full_name || "A Well-Wisher"}
                  </p>

                  {voice.message && (
                    <p className="mt-2 text-xs leading-[1.8] text-[#dfd0c4]">
                      {voice.message}
                    </p>
                  )}

                  {voice.audioUrl ? (
                    <audio
                      controls
                      preload="none"
                      src={voice.audioUrl}
                      className="mt-4 w-full"
                    >
                      Your browser does not support audio playback.
                    </audio>
                  ) : (
                    <p className="mt-3 text-xs text-[#dfd0c4]">
                      This recording is temporarily unavailable.
                    </p>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
                className="border border-[#b99a55] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#dfc58e] transition hover:bg-[#b99a55] hover:text-[#251e15] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-xs text-[#dfd0c4]">Page {currentPage}</span>

              <button
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={!hasNextPage}
                className="border border-[#b99a55] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#dfc58e] transition hover:bg-[#b99a55] hover:text-[#251e15] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <p className="py-8 text-sm leading-[1.8] text-[#dfd0c4]">
            The voices and blessings shared here will appear once they have been
            approved.
          </p>
        )}

        <span className="mt-8 block text-[8px] tracking-[0.2em] text-[#d9c69c]">
          YOUR VOICE IS PART OF THE STORY
        </span>
      </div>
    </section>
  );
}
