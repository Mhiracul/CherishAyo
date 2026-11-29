import { useEffect, useRef, useState } from "react";
import {
  X,
  Mic,
  Send,
  ArrowRight,
  Square,
  Play,
  RotateCcw,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

export default function Modal({
  type,
  onClose,
  onSubmit,
  rsvp,
  setRsvp,
  prayer,
  setPrayer,
}) {
  const titles = {
    rsvp: "Your RSVP",
    voice: "40 Voices",
    prayer: "Leave a Prayer",
  };

  // Voice recording state
  const [voiceName, setVoiceName] = useState("");
  const [voiceMessage, setVoiceMessage] = useState("");
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const [voiceSuccess, setVoiceSuccess] = useState(false);
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpError, setRsvpError] = useState("");
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [prayerSubmitting, setPrayerSubmitting] = useState(false);
  const [prayerError, setPrayerError] = useState("");
  const [prayerSuccess, setPrayerSuccess] = useState(false);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  // Release microphone and audio URL when modal closes or changes
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      setVoiceError("");
      setAudioBlob(null);

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl("");
      }

      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        throw new Error(
          "Your browser does not support audio recording. Please try another browser.",
        );
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const supportedTypes = ["audio/webm", "audio/mp4", "audio/ogg"];

      const mimeType = supportedTypes.find((type) =>
        MediaRecorder.isTypeSupported(type),
      );

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch (error) {
      setVoiceError(error.message || "Unable to access your microphone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const resetRecording = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    setAudioUrl("");
    setAudioBlob(null);
    setVoiceError("");
  };

  const submitVoice = async (event) => {
    event.preventDefault();

    if (!audioBlob) {
      setVoiceError("Please record your voice message first.");
      return;
    }

    if (!voiceName.trim()) {
      setVoiceError("Please enter your name.");
      return;
    }

    let stage = "Preparing recording";

    try {
      setUploading(true);
      setVoiceError("");

      const mimeType = audioBlob.type.split(";")[0];

      const extensions = {
        "audio/webm": "webm",
        "audio/mp4": "mp4",
        "audio/mpeg": "mp3",
        "audio/wav": "wav",
        "audio/ogg": "ogg",
      };

      const extension = extensions[mimeType];

      if (!extension) {
        throw new Error(`Unsupported recording format: ${audioBlob.type}`);
      }

      const filePath = `public-submissions/${crypto.randomUUID()}.${extension}`;

      console.log("Recording details:", {
        mimeType,
        fileSize: audioBlob.size,
        filePath,
      });

      stage = "Uploading audio to Supabase Storage";

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("voice-recordings")
        .upload(filePath, audioBlob, {
          contentType: mimeType,
          upsert: false,
        });

      if (uploadError) {
        console.error("Storage upload failed:", uploadError);
        throw uploadError;
      }

      console.log("Audio uploaded successfully:", uploadData);

      stage = "Saving recording details to the database";

      const { data: databaseData, error: databaseError } = await supabase
        .from("voice_messages")
        .insert({
          full_name: voiceName.trim(),
          message: voiceMessage.trim() || null,
          audio_path: filePath,
          status: "pending",
        });

      if (databaseError) {
        console.error("Database insert failed:", databaseError);
        throw databaseError;
      }

      console.log("Database submission successful:", databaseData);

      setVoiceSuccess(true);
    } catch (error) {
      console.error(`Failed at stage: ${stage}`, error);

      setVoiceError(`${stage} failed: ${error.message || "Please try again."}`);
    } finally {
      setUploading(false);
    }
  };

  const submitRSVP = async (event) => {
    event.preventDefault();

    if (!rsvp.name.trim() || !rsvp.phone.trim()) {
      setRsvpError("Please provide your full name and phone number.");
      return;
    }

    try {
      setRsvpSubmitting(true);
      setRsvpError("");

      const { error } = await supabase.from("rsvps").insert({
        full_name: rsvp.name.trim(),
        phone: rsvp.phone.trim(),
        attending: rsvp.response === "yes",
      });

      if (error) throw error;

      setRsvpSuccess(true);
    } catch (error) {
      console.error("RSVP submission failed:", error);
      setRsvpError(
        error.message || "Unable to submit your RSVP. Please try again.",
      );
    } finally {
      setRsvpSubmitting(false);
    }
  };

  const submitPrayer = async (event) => {
    event.preventDefault();

    if (!prayer.message.trim()) {
      setPrayerError("Please enter your prayer or blessing.");
      return;
    }

    try {
      setPrayerSubmitting(true);
      setPrayerError("");

      const { error } = await supabase.from("prayers").insert({
        full_name: prayer.name.trim() || null,
        prayer: prayer.message.trim(),
        status: "pending",
      });

      if (error) throw error;

      setPrayerSuccess(true);
      setPrayer({ name: "", message: "" });
    } catch (error) {
      console.error("Prayer submission failed:", error);

      setPrayerError(
        error.message || "Unable to submit your prayer. Please try again.",
      );
    } finally {
      setPrayerSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X />
        </button>

        <span className="eyebrow">40 YEARS OF GRACE</span>
        <h2>{titles[type]}</h2>

        {type === "rsvp" &&
          (rsvpSuccess ? (
            <div className="text-center">
              <div className="record-placeholder">
                <span className="text-3xl text-[#b99a55]">✓</span>

                <b>Thank you for responding!</b>

                <span>
                  Your RSVP has been received successfully. We look forward to
                  celebrating this remarkable milestone with you.
                </span>
              </div>

              <button
                type="button"
                className="button button-primary"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submitRSVP}>
              <p>
                Please confirm whether you will be joining us. This invitation
                admits one person only.
              </p>

              <label>
                Full name
                <input
                  required
                  value={rsvp.name}
                  onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })}
                  placeholder="Your full name"
                />
              </label>

              <label>
                Phone number
                <input
                  required
                  value={rsvp.phone}
                  onChange={(e) => setRsvp({ ...rsvp, phone: e.target.value })}
                  placeholder="Your phone number"
                />
              </label>

              <label>
                Will you attend?
                <select
                  value={rsvp.response}
                  onChange={(e) =>
                    setRsvp({ ...rsvp, response: e.target.value })
                  }
                >
                  <option value="yes">Joyfully accepting</option>
                  <option value="no">Regretfully unable to attend</option>
                </select>
              </label>

              {rsvpError && (
                <p role="alert" className="text-sm text-red-500">
                  {rsvpError}
                </p>
              )}

              <button
                className="button button-primary"
                type="submit"
                disabled={rsvpSubmitting}
              >
                {rsvpSubmitting ? "Submitting..." : "Submit RSVP"}
                <ArrowRight size={16} />
              </button>
            </form>
          ))}

        {type === "voice" &&
          (voiceSuccess ? (
            <div className="voice-modal-content text-center">
              <div className="record-placeholder">
                <span className="text-3xl text-[#b99a55]">✓</span>

                <b>Thank you for sharing your voice!</b>

                <span>
                  Your birthday tribute has been received successfully. Thank
                  you for being part of this remarkable story.
                </span>
              </div>

              <button
                type="button"
                className="button button-primary"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submitVoice} className="voice-modal-content">
              <p>
                Record a short birthday tribute, memory or prayer. You can
                preview it before submitting.
              </p>

              <label>
                Your name
                <input
                  required
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value)}
                  placeholder="Your full name"
                />
              </label>

              <label>
                Your message (optional)
                <textarea
                  rows="3"
                  value={voiceMessage}
                  onChange={(e) => setVoiceMessage(e.target.value)}
                  placeholder="Add a short message about your recording..."
                />
              </label>

              <div className="record-placeholder">
                <Mic size={30} />

                <b>
                  {recording
                    ? "Recording in progress..."
                    : audioBlob
                      ? "Recording ready"
                      : "Record your voice"}
                </b>

                <span>
                  {recording
                    ? "Speak clearly into your microphone."
                    : audioBlob
                      ? "You can listen before submitting."
                      : "Allow microphone access when your browser asks."}
                </span>

                {!recording && !audioBlob && (
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={startRecording}
                  >
                    <Mic size={16} /> Start Recording
                  </button>
                )}

                {recording && (
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={stopRecording}
                  >
                    <Square size={15} /> Stop Recording
                  </button>
                )}

                {audioBlob && (
                  <div className="w-full">
                    <audio controls src={audioUrl} className="w-full" />

                    <button
                      type="button"
                      className="button"
                      onClick={resetRecording}
                    >
                      <RotateCcw size={15} /> Record Again
                    </button>
                  </div>
                )}
              </div>

              {voiceError && (
                <p role="alert" className="text-sm text-red-500">
                  {voiceError}
                </p>
              )}

              <button
                className="button button-primary"
                type="submit"
                disabled={!audioBlob || uploading || recording}
              >
                {uploading ? "Submitting..." : "Submit Your Voice"}
                <Send size={15} />
              </button>
            </form>
          ))}

        {type === "prayer" &&
          (prayerSuccess ? (
            <div className="text-center">
              <div className="record-placeholder">
                <span className="text-3xl text-[#b99a55]">✓</span>

                <b>Thank you for your prayer!</b>

                <span>
                  Your prayer has been received successfully. Thank you for
                  sharing your blessings for Reverend Cherish and his wife.
                </span>
              </div>

              <button
                type="button"
                className="button button-primary"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submitPrayer}>
              <p>
                Share a prayer, Scripture or blessing for Reverend Cherish and
                his wife.
              </p>

              <label>
                Your name (optional)
                <input
                  value={prayer.name}
                  onChange={(e) =>
                    setPrayer({ ...prayer, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </label>

              <label>
                Your prayer
                <textarea
                  required
                  rows="5"
                  value={prayer.message}
                  onChange={(e) =>
                    setPrayer({ ...prayer, message: e.target.value })
                  }
                  placeholder="Write your prayer or blessing..."
                />
              </label>

              {prayerError && (
                <p role="alert" className="text-sm text-red-500">
                  {prayerError}
                </p>
              )}

              <button
                className="button button-primary"
                type="submit"
                disabled={prayerSubmitting}
              >
                {prayerSubmitting ? "Submitting..." : "Send Your Prayer"}
                <Send size={15} />
              </button>
            </form>
          ))}
      </div>
    </div>
  );
}
