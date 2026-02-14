import { Button } from "@/components/ui/button";

export function Hero() {

  return (
    <section className="mx-auto max-w-5xl px-6 pt-28 pb-32 text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          There’s nothing you can’t automate
          <span className="block text-purple-400">with Flowwhip</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-white/70">
          Build production‑grade AI automation workflows with event‑driven execution,
          enterprise security, and global payments.
        </p>
        <div className="pointer-events-none absolute inset-0 -z-10">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.18),transparent_40%)]" />
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(255,115,0,0.18),transparent_40%)]" />
</div>

        <div className="mt-10 flex justify-center gap-4">
          <Button size="lg" className="rounded-full bg-gradient-to-r from-orange-500 to-red-500">
            Start building
          </Button>
          <Button size="lg" variant="outline" className="rounded-full">
            View docs
          </Button>
        </div>
      </section>
  );
}
      