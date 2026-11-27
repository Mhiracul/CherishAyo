import { Pause, Play, Volume2, VolumeX } from "lucide-react";
export default function MusicPlayer({
  audioRef,
  musicOn,
  muted,
  toggleMusic,
  toggleMute,
}) {
  return (
    <>
      <audio ref={audioRef} src="/audio/worship.mp3" loop preload="none" />
      <div className="music-control">
        <button
          onClick={toggleMusic}
          aria-label={musicOn ? "Pause music" : "Play music"}
        >
          {musicOn ? <Pause size={17} /> : <Play size={17} />}
        </button>
        <span>
          {musicOn ? "Worship music playing" : "Play celebration music"}
        </span>
        <button onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </>
  );
}
