export function VideoPitch() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-32 text-center">
      <p className="text-white/70">You can</p>
      <h3 className="mt-2 text-2xl">▶ Watch this video to hear our pitch</h3>
      <div className="mt-8 aspect-video rounded-2xl bg-black/60 border border-white/10 flex items-center justify-center">
        <span className="text-white/40">Video Embed</span>
        <iframe
  className="w-full h-full rounded-2xl"
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
  title="Flowwhip overview"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
/>

      </div>
    </section>
  );
}