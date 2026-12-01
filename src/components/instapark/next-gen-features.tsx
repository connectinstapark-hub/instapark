import { useEffect, useState } from "react";
import { Timer, CarFront, PhoneForwarded, Moon, HeartPulse, BellRing } from "lucide-react";
import { Reveal } from "@/components/instapark/reveal";
import { Parallax } from "@/components/instapark/parallax";

const modes = ["Active", "Home DND", "Valet Mode"] as const;

function Countdown() {
  const [mins, setMins] = useState<2 | 5>(2);
  const [left, setLeft] = useState(120);
  useEffect(() => { setLeft(mins * 60); }, [mins]);
  useEffect(() => {
    const t = window.setInterval(() => setLeft((s) => (s <= 1 ? mins * 60 : s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [mins]);
  const pct = left / (mins * 60);
  return <div className="rounded-2xl bg-brand-deep p-4 text-brand-foreground">
    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-foreground/60">Scanner's screen</p>
    <p className="mt-1 text-sm font-semibold">“Coming down in {mins} mins”</p>
    <p className="mt-2 font-display text-4xl font-bold tabular-nums text-gold" aria-live="off">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</p>
    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-foreground/15"><div className="h-full rounded-full bg-gold transition-[width] duration-1000 ease-linear" style={{ width: `${pct * 100}%` }} /></div>
    <div role="radiogroup" aria-label="Preview reply time" className="mt-4 grid grid-cols-2 gap-2">{([2, 5] as const).map((m) => <button key={m} type="button" role="radio" aria-checked={mins === m} onClick={() => setMins(m)} className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${mins === m ? "bg-gold text-gold-foreground" : "bg-brand-foreground/10 text-brand-foreground/80 hover:bg-brand-foreground/20"}`}>{m} min reply</button>)}</div>
  </div>;
}

export function NextGenFeatures() {
  const [mode, setMode] = useState<(typeof modes)[number]>("Active");
  return <section className="relative overflow-hidden bg-background px-5 py-20 lg:px-8">
    <Parallax speed={0.18} className="pointer-events-none absolute -left-24 top-10"><div className="glow-orb size-80 bg-gold/25" /></Parallax>
    <div className="relative mx-auto max-w-6xl">
      <Reveal><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Next-gen everyday features</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Smarter Than a Sticker. Calmer Than a Honk.</h2></Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <Reveal delay={0} className="lift-card flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-gold"><Timer className="size-5" /></span>
          <h3 className="mt-5 font-display text-xl font-bold">Live “Walk-Back Countdown”</h3>
          <p className="mt-1 text-xs font-semibold text-primary">2m / 5m Auto-ETA</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">One-tap status reply that shows a live countdown on the scanner's screen — defusing blocked-car tension immediately.</p>
          <div className="mt-6"><Countdown /></div>
        </Reveal>
        <Reveal delay={120} className="lift-card flex flex-col rounded-3xl border-2 border-gold bg-brand p-7 text-brand-foreground shadow-[0_0_60px_-24px_var(--gold)]">
          <span className="flex size-11 items-center justify-center rounded-xl bg-gold text-brand-deep"><CarFront className="size-5" /></span>
          <h3 className="mt-5 font-display text-xl font-bold">Zero-Touch “Scan-to-Call-Car” Valet Bridge</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-foreground/80">Your permanent windshield tag links directly to <strong>InstaPark</strong> valet venues — request your car to the porch without paper slips.</p>
          <ol className="mt-6 space-y-2 text-sm">{["Scan your own tag at the venue", "Valet desk gets the request instantly", "Car arrives at the porch"].map((t, i) => <li key={t} className="flex items-center gap-3 rounded-xl bg-brand-foreground/10 px-3 py-2.5"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-brand-deep">{i + 1}</span>{t}</li>)}</ol>
        </Reveal>
        <Reveal delay={240} className="lift-card flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-gold"><PhoneForwarded className="size-5" /></span>
          <h3 className="mt-5 font-display text-xl font-bold">15-Second Family Escalation + Home DND / Valet Mode</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">Unanswered calls auto-forward to a spouse or chauffeur after 15 seconds. Plus one-tap modes, an Emergency Blood Group ICE card and PUC / Insurance / MOT expiry WhatsApp alerts.</p>
          <div role="radiogroup" aria-label="Preview tag mode" className="mt-6 grid grid-cols-3 gap-1 rounded-full bg-muted p-1">{modes.map((m) => <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={`rounded-full px-2 py-2 text-xs font-semibold transition-colors ${mode === m ? "bg-brand text-brand-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}>{m}</button>)}</div>
          <ul className="mt-4 grid gap-2 text-xs">{[[HeartPulse, "Blood group ICE card"], [BellRing, "Expiry WhatsApp alerts"], [Moon, "Pause alerts at home"]].map(([I, t]) => { const Icon = I as typeof Moon; return <li key={t as string} className="flex items-center gap-2 text-muted-foreground"><Icon className="size-4 shrink-0 text-primary" />{t as string}</li>; })}</ul>
        </Reveal>
      </div>
    </div>
  </section>;
}
