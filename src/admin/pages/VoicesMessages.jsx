import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  RefreshCw,
  Play,
  Pause,
  CheckCircle,
  XCircle,
  Trash2,
  Mic,
} from "lucide-react";

export default function VoiceMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [playingId, setPlayingId] = useState(null);
  const [audio, setAudio] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("voice_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const messagesWithUrls = await Promise.all(
        (data || []).map(async (message) => {
          const { data: signedData, error: signedError } =
            await supabase.storage
              .from("voice-recordings")
              .createSignedUrl(message.audio_path, 3600);

          return {
            ...message,
            audioUrl: signedError ? null : signedData.signedUrl,
          };
        }),
      );

      setMessages(messagesWithUrls);
    } catch (error) {
      console.error("Unable to load voice messages:", error);
      setError(error.message || "Unable to load voice messages.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();

    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [fetchMessages]);

  const playRecording = async (message) => {
    if (!message.audioUrl) {
      setError("This recording could not be accessed.");
      return;
    }

    if (playingId === message.id && audio) {
      audio.pause();
      setPlayingId(null);
      return;
    }

    if (audio) {
      audio.pause();
    }

    const player = new Audio(message.audioUrl);

    player.onended = () => {
      setPlayingId(null);
      setAudio(null);
    };

    player.onerror = () => {
      setError("Unable to play this recording.");
      setPlayingId(null);
      setAudio(null);
    };

    try {
      await player.play();
      setAudio(player);
      setPlayingId(message.id);
      setError("");
    } catch {
      setError("Your browser could not play this recording.");
    }
  };

  const updateStatus = async (id, status) => {
    setProcessingId(id);
    setError("");

    try {
      const { error } = await supabase
        .from("voice_messages")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      await fetchMessages();
    } catch (error) {
      setError(error.message || "Unable to update recording.");
    } finally {
      setProcessingId(null);
    }
  };

  const deleteMessage = async (message) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this voice recording?",
    );

    if (!confirmed) return;

    setProcessingId(message.id);
    setError("");

    try {
      if (audio && playingId === message.id) {
        audio.pause();
        setAudio(null);
        setPlayingId(null);
      }

      const { error: storageError } = await supabase.storage
        .from("voice-recordings")
        .remove([message.audio_path]);

      if (storageError) throw storageError;

      const { error: databaseError } = await supabase
        .from("voice_messages")
        .delete()
        .eq("id", message.id);

      if (databaseError) throw databaseError;

      await fetchMessages();
    } catch (error) {
      setError(error.message || "Unable to delete recording.");
    } finally {
      setProcessingId(null);
    }
  };

  const statusStyle = {
    pending: "bg-amber-50 text-amber-700",
    approved: "bg-green-50 text-green-700",
    rejected: "bg-red-50 text-red-700",
  };

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#b99a55]">
            COMMUNITY TRIBUTES
          </span>

          <h2 className="mt-2 font-display text-3xl text-wine">
            Voice Messages
          </h2>

          <p className="mt-2 text-sm text-[#776e61]">
            Review and manage submitted birthday recordings.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          disabled={loading}
          className="inline-flex items-center gap-2 border border-[#b99a55] px-4 py-3 text-xs font-semibold text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="py-12 text-center text-sm text-[#776e61]">
          Loading voice messages...
        </p>
      ) : messages.length === 0 ? (
        <div className="border border-[#b99a55]/30 bg-white px-6 py-16 text-center">
          <Mic size={32} className="mx-auto text-[#b99a55]" />
          <h3 className="mt-4 font-display text-2xl text-wine">
            No voice messages yet
          </h3>
          <p className="mt-2 text-sm text-[#776e61]">
            New recordings will appear here when guests submit them.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <article
              key={message.id}
              className="border border-[#b99a55]/30 bg-white p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-wine">
                    {message.full_name || "Anonymous"}
                  </h3>

                  <p className="mt-1 text-xs text-[#776e61]">
                    {new Date(message.created_at).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    statusStyle[message.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {message.status}
                </span>
              </div>

              {message.message && (
                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#776e61]">
                  {message.message}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => playRecording(message)}
                  disabled={!message.audioUrl}
                  className="inline-flex items-center gap-2 bg-wine px-4 py-3 text-xs font-semibold text-white transition hover:bg-wine-dark disabled:opacity-50"
                >
                  {playingId === message.id ? (
                    <Pause size={15} />
                  ) : (
                    <Play size={15} />
                  )}

                  {playingId === message.id ? "Pause" : "Play Recording"}
                </button>

                <button
                  onClick={() => updateStatus(message.id, "approved")}
                  disabled={
                    processingId === message.id || message.status === "approved"
                  }
                  className="inline-flex items-center gap-2 border border-green-200 px-4 py-3 text-xs font-semibold text-green-700 hover:bg-green-50 disabled:opacity-40"
                >
                  <CheckCircle size={15} />
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(message.id, "rejected")}
                  disabled={
                    processingId === message.id || message.status === "rejected"
                  }
                  className="inline-flex items-center gap-2 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-40"
                >
                  <XCircle size={15} />
                  Reject
                </button>

                <button
                  onClick={() => deleteMessage(message)}
                  disabled={processingId === message.id}
                  className="inline-flex items-center gap-2 border border-[#d8cec0] px-4 py-3 text-xs font-semibold text-[#776e61] hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>

              {processingId === message.id && (
                <p className="mt-3 text-xs text-[#776e61]">Processing...</p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
