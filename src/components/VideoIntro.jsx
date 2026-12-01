export default function VideoIntro({ onFinish }) {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#3d101d]">
      <video
        autoPlay
        muted
        playsInline
        onEnded={onFinish}
        onError={onFinish}
        className="absolute inset-0 h-full w-full object-cover md:object-contain"
      >
        <source src="/card-opening-only.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
