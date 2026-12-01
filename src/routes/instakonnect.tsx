import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, ShieldCheck, Check, X, Building2, Car } from "lucide-react";
import { SiteNav } from "@/components/instapark/site-nav";
import { SiteFooter } from "@/components/instapark/site-footer";
import { InstaConnectRequest } from "@/components/instapark/instaconnect-request";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { InstaConnectPreview, CONNECT_STEPS } from "@/components/instapark/instaconnect-preview";
import { Parallax } from "@/components/instapark/parallax";
import { Reveal } from "@/components/instapark/reveal";
import { RealWorldProblem } from "@/components/instapark/real-world-problem";
import { NextGenFeatures } from "@/components/instapark/next-gen-features";
import { CONNECT_FAQS, CONNECT_PACKS, type RequestKind } from "@/lib/instaconnect";

const description = "instaKonnect by InstaPark: privacy-first QR contact tags for cars, bikes, EVs and belongings. Reach owners through secure anonymous calls with no app download. Plate verification protects both numbers; WhatsApp and SMS alerts are coming soon.";
export const Route = createFileRoute("/instakonnect")({
  head: () => ({
    meta: [{ title: "instaKonnect — Privacy QR Contact Tags by InstaPark" }, { name: "description", content: description }, { property: "og:title", content: "instaKonnect — Privacy QR Contact Tags by InstaPark" }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: "https://park-instantly-lovely.lovable.app/instakonnect" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "https://park-instantly-lovely.lovable.app/instakonnect" }],
  }),
  component: InstaConnectPage,
});

const packs = [
  { pack: 0, img: "/instakonnect-ev.jpg", tag: "Solo", title: "Solo Car / Bike Decal Pack", points: ["Weatherproof QR windshield / visor tag", "Lifetime free core alerts", "No monthly subscription"], cta: "Order Solo Pack" },
  { pack: 1, img: "/instakonnect-personal.jpg", tag: "Best value", title: "Family Mobility & Travel Bundle", points: ["2 car decals", "2 bike / helmet tags", "2 luggage / pet tags"], cta: "Order Family Bundle" },
  { pack: 2, img: "/instakonnect-keyfob.jpg", tag: "VIP", title: "VIP Luxury Leather & Metal Key Fob Cover", points: ["Tan / black leather with zinc-alloy buckle", "QR laser-engraved on the black metal carabiner", "Ideal for daily carry & executive gifting"], cta: "Pre-Book Key Cover" },
] as const;

function InstaConnectPage() {
  const [kind, setKind] = useState<RequestKind | null>(null);
  const [pack, setPack] = useState<string | undefined>(undefined);
  const order = (i?: number) => { setPack(i === undefined ? undefined : CONNECT_PACKS[i]); setKind("individual"); };
  return <div className="min-h-screen bg-background">
    <SiteNav solid />
    <main>
      <section className="relative isolate overflow-hidden bg-brand-deep pt-28 text-brand-foreground lg:pt-32">
        <Parallax speed={0.35} className="absolute inset-x-0 -top-24 -bottom-24 -z-10"><img src="/instakonnect-vehicle.jpg" alt="instaKonnect vehicle QR tag on a car windshield" width={1672} height={941} className="h-full w-full object-cover object-center" fetchPriority="high" /></Parallax>
        <div aria-hidden className="connect-photo-scrim pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-10" />
        <Parallax speed={-0.15} className="pointer-events-none absolute -left-20 top-20 -z-10"><div className="glow-orb size-80 bg-gold/25" /></Parallax>
        <Parallax speed={0.25} className="pointer-events-none absolute right-0 bottom-0 -z-10"><div className="glow-orb size-96 bg-brand/70" /></Parallax>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-20">
          <Reveal className="max-w-xl">
            <p className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-gold"><ShieldCheck className="size-4 shrink-0" />BY INSTAPARK • 100% NUMBER PRIVACY</p>
            <p className="gold-text mt-6 font-display text-5xl font-bold sm:text-6xl">instaKonnect</p>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">Let Anyone Reach You — <span className="text-gold">Without Sharing Your Number.</span></h1>
            <p className="mt-5 text-base leading-relaxed text-brand-foreground/85">Stick the smart <strong>instaKonnect</strong> QR tag on your car, bike, EV, or valuables. Anyone can scan it with their phone camera—no app download needed—to reach you via a secure anonymous call, WhatsApp, or SMS while keeping both phone numbers 100% private.</p>
            <p className="mt-3 text-sm text-brand-foreground/75">Secure anonymous calling is live now. WhatsApp and SMS alerts are coming soon.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="gold" className="h-auto min-h-11 whitespace-normal px-5 py-3" onClick={() => order()}>Order instaKonnect Tags<ArrowRight /></Button>
              <Button asChild variant="brandOutline" className="h-auto min-h-11 whitespace-normal px-5 py-3"><Link to="/instakonnect/business">For Societies & Venues (Bulk)</Link></Button>
            </div>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-3">{[["0", "App downloads"], ["100%", "Number privacy"], ["4", "Digit plate check"]].map(([n, l]) => <div key={l} className="glass-card rounded-xl px-3 py-3"><p className="font-display text-2xl font-bold text-gold">{n}</p><p className="mt-1 text-[11px] leading-tight text-brand-foreground/75">{l}</p></div>)}</div>
          </Reveal>
          <Parallax speed={-0.08}><div className="float-slow"><InstaConnectPreview /></div></Parallax>
        </div>
      </section>
      <section aria-label="Choose your path" className="relative z-10 -mt-8 px-5 lg:px-8"><div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        <Reveal><button type="button" onClick={() => document.getElementById("packs")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="lift-card group flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-xl"><span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-gold"><Car className="size-6" /></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold uppercase tracking-wider text-primary">Individuals</span><span className="mt-1 block font-display text-lg font-bold">For My Vehicle & Family</span></span><ArrowDown className="size-5 shrink-0 text-primary transition-transform group-hover:translate-y-1" /></button></Reveal>
        <Reveal delay={120}><Link to="/instakonnect/business" className="lift-card group flex w-full items-center gap-4 rounded-2xl border-2 border-gold bg-brand p-5 text-brand-foreground shadow-xl"><span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold text-brand-deep"><Building2 className="size-6" /></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold uppercase tracking-wider text-gold">Business</span><span className="mt-1 block font-display text-lg font-bold">For Societies, Hotels & Valet Venues →</span></span><ArrowRight className="size-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" /></Link></Reveal>
      </div></section>
      <div className="h-12" />
      <RealWorldProblem stepsId="how-it-works" />
      <section id="how-it-works" className="relative overflow-hidden bg-cream px-5 py-20 lg:px-8">
        <Parallax speed={0.2} className="pointer-events-none absolute -right-24 top-0"><div className="glow-orb size-80 bg-gold/30" /></Parallax>
        <div className="relative mx-auto max-w-6xl"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">From a scan to a private connection</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Four steps. Both numbers protected.</h2></Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{CONNECT_STEPS.map((step, index) => <Reveal as="li" delay={index * 120} key={step.title} className="lift-card relative overflow-hidden rounded-2xl border border-border bg-card p-6"><span aria-hidden className="absolute -right-2 -top-6 font-display text-8xl font-bold text-primary/10">{index + 1}</span><span className="flex size-11 items-center justify-center rounded-xl bg-brand font-display text-lg font-bold text-gold">0{index + 1}</span><h3 className="mt-5 text-lg font-semibold">{step.title}{index === 0 ? <span className="mt-2 block text-xs font-semibold text-primary">No App Needed</span> : null}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>{index === 2 ? <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Standard: GJ01AB 1234 → 1234<br />BH: 22 BH 1234 AA → 1234<br />Short plates: 7 or 0007</p> : null}</Reveal>)}</ol>
        </div>
      </section>
      <NextGenFeatures />
      <section className="relative overflow-hidden bg-brand-deep px-5 py-20 text-brand-foreground lg:px-8">
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
        <Parallax speed={-0.2} className="pointer-events-none absolute left-1/3 top-10"><div className="glow-orb size-96 bg-brand" /></Parallax>
        <div className="relative mx-auto max-w-6xl">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Same contact. More privacy.</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Leave a tag. Not your number.</h2></Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal className="glass-card rounded-2xl p-7 opacity-80"><h3 className="text-xl font-semibold">The old way</h3><p className="mt-1 text-sm text-brand-foreground/60">Paper slips on the dashboard</p><ul className="mt-6 space-y-4">{["Exposes your personal number to strangers", "Invites spam calls and harassment", "Fades in sunlight", "Only works when someone looks closely"].map((text) => <li key={text} className="flex gap-3 text-sm text-brand-foreground/65"><X className="size-4 shrink-0" />{text}</li>)}</ul></Reveal>
            <Reveal delay={150} className="glass-card rounded-2xl border-gold/60 p-7 shadow-[0_0_60px_-20px_var(--gold)]"><h3 className="text-xl font-semibold text-gold">The instaKonnect way</h3><p className="mt-1 text-sm text-brand-foreground/70">Smart, masked QR contact</p><ul className="mt-6 space-y-4">{["100% phone number privacy", "Secure anonymous voice calls — live now", "Opens in a browser from any phone camera", "Weatherproof tags made to last for years"].map((text) => <li key={text} className="flex gap-3 text-sm"><Check className="size-4 shrink-0 text-gold" />{text}</li>)}</ul></Reveal>
          </div>
        </div>
      </section>
      <section id="packs" className="scroll-mt-24 px-5 py-20 lg:px-8"><div className="mx-auto max-w-6xl">
        <Reveal><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Individual packs & key covers</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Pick Your instaKonnect Pack.</h2></Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">{packs.map((p, i) => <Reveal key={p.title} delay={i * 120} className={`lift-card group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm ${p.pack === 2 ? "border-2 border-gold" : "border-border"}`}>
          <div className="relative aspect-[4/3] overflow-hidden"><img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-foreground">{p.tag}</span></div>
          <div className="flex flex-1 flex-col p-6"><h3 className="font-display text-xl font-bold">{p.title}</h3><ul className="mt-4 flex-1 space-y-3">{p.points.map((t) => <li key={t} className="flex gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{t}</li>)}</ul><Button variant="gold" className="mt-6 h-auto min-h-11 whitespace-normal px-5 py-3" onClick={() => order(p.pack)}>{p.cta}<ArrowRight /></Button></div>
        </Reveal>)}</div>
        <Reveal delay={150} className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-brand p-6 text-brand-foreground"><Building2 className="size-7 shrink-0 text-gold" /><p className="min-w-0 flex-1 text-sm font-medium">Deploying for a society, hotel, dealership or valet venue?</p><Button asChild variant="gold"><Link to="/instakonnect/business">See business plans<ArrowRight /></Link></Button></Reveal>
      </div></section>
      <section className="bg-cream px-5 py-20 lg:px-8"><div className="mx-auto max-w-3xl"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">A little more clarity</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Your questions, answered.</h2></Reveal><Accordion type="single" collapsible className="mt-6">{CONNECT_FAQS.map((faq, index) => <AccordionItem key={faq.q} value={`faq-${index}`}><AccordionTrigger className="py-5 text-base">{faq.q}</AccordionTrigger><AccordionContent className="leading-relaxed text-muted-foreground">{faq.a}</AccordionContent></AccordionItem>)}</Accordion><div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl bg-brand p-6 text-brand-foreground"><ShieldCheck className="size-7 text-gold" /><p className="flex-1 text-sm font-medium">Stay reachable. Stay private.</p><Button variant="gold" onClick={() => order()}>Get your instaKonnect tag<ArrowRight /></Button></div></div></section>
    </main>
    <SiteFooter />
    <InstaConnectRequest kind={kind} pack={pack} onClose={() => setKind(null)} />
  </div>;
}