export function TrustSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-32">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6">
          <h4 className="font-semibold">Top 50 GitHub</h4>
          <p className="mt-2 text-sm text-white/60">Open-source, trusted, and battle-tested.</p>
        </div>
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6">
          <h4 className="font-semibold">4.9/5 on G2</h4>
          <p className="mt-2 text-sm text-white/60">A solid automation platform that just works.</p>
        </div>
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6">
          <h4 className="font-semibold">200k+ community</h4>
          <p className="mt-2 text-sm text-white/60">Built with and for developers.</p>
        </div>
      </div>
    </section>
  );
}
