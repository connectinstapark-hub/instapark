import { createFileRoute } from "@tanstack/react-router";
import { Building2, Hotel, CarFront, Check } from "lucide-react";
import { SiteNav } from "@/components/instapark/site-nav";
import { SiteFooter } from "@/components/instapark/site-footer";
import { Reveal } from "@/components/instapark/reveal";
import { Parallax } from "@/components/instapark/parallax";
import { VerticalHero, SectionHead, LeadForm, scrollToForm, verticalHead } from "@/components/instapark/instakonnect-vertical";
import type { LeadField } from "@/lib/instaconnect";

export const Route = createFileRoute("/instakonnect_/business")({
  head: () => verticalHead("/instakonnect/business", "instaKonnect for Societies, Hotels & Business | InstaPark", "Co-branded privacy QR tags for residential societies, hotels, valet venues, dealerships and EV hubs. Apply for a 50-tag pilot or bulk quote.", "/instakonnect-societies.jpg"),
  component: BusinessPage,
});

const pillars = [
  { icon: Building2, img: "/instakonnect-societies.jpg", title: "Residential Societies & Corporate Parks (RWAs)", points: ["Co-branded [Society Name] × instaKonnect windshield decals", "QR guard gate-pass logging", "Zero resident number leaks on WhatsApp groups"] },
  { icon: Hotel, img: "/instakonnect-valet.jpg", title: "Hotels, Banquet Halls & InstaPark Valet Venues", points: ["Seamless Scan-to-Call-Car porch retrieval", "Co-branded windshield decals", "VIP leather & metal key covers as guest takeaways"] },
  { icon: CarFront, img: "/instakonnect-ev.jpg", title: "Auto Dealerships, EV Hubs & Detailing Studios", points: ["High-retention gifting at delivery or service", "EV charging bay handover alerts", "Your logo on every customer's car"] },
];

const fields: readonly LeadField[] = [
  { key: "org", label: "Organization / Society Name", type: "text", autoComplete: "organization" },
  { key: "segment", label: "Segment", type: "select", autoComplete: "off", options: ["Residential Society / RWA", "Hotel / Banquet / Valet Venue", "Corporate Park / EV Hub", "Car Dealership / Detailing Studio"] },
  { key: "quantity", label: "Estimated Tag Quantity", type: "select", autoComplete: "off", options: ["50–100 Pilot", "100–500", "500+"] },
  { key: "name", label: "Contact Name", type: "text", autoComplete: "name" },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "city", label: "City", type: "text", autoComplete: "address-level2" },
];

function BusinessPage() {
  return <div className="min-h-screen bg-background">
    <SiteNav solid />
    <main>
      <VerticalHero img="/instakonnect-societies.jpg" alt="Residential society parking with instaKonnect tags" className="bg-brand-deep text-brand-foreground" scrim="bg-gradient-to-r from-brand-deep via-brand-deep/85 to-brand-deep/30" badgeClass="glass-card text-gold" badge="FOR RESIDENTIAL SOCIETIES, HOTELS, VALET VENUES & DEALERSHIPS" title={<>Co-Branded Privacy QR Tags for <span className="gold-text">Communities, Venues & Fleets.</span></>} sub="Eliminate basement parking disputes, streamline security guard gate logs, and turn every valet guest or car buyer into a protected driver—with your logo printed right on the tag." cta="Apply for a 50-Tag Pilot / Bulk Quote" onCta={() => scrollToForm("business-form")} />
      <section className="relative overflow-hidden bg-cream px-5 py-20 lg:px-8">
        <Parallax speed={0.2} className="pointer-events-none absolute -right-24 top-0"><div className="glow-orb size-96 bg-gold/30" /></Parallax>
        <div className="relative mx-auto max-w-6xl">
          <SectionHead eyebrow="3 deployment pillars" title="One Platform. Every Kind of Parking Community." className="text-brand-deep" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">{pillars.map((p, i) => <Reveal key={p.title} delay={i * 120} className="lift-card group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="relative aspect-[16/10] overflow-hidden"><img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 to-transparent" /><span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-gold text-brand-deep"><p.icon className="size-5" /></span><span className="absolute right-4 top-4 font-display text-5xl font-bold text-brand-foreground/30">0{i + 1}</span></div>
            <div className="flex flex-1 flex-col p-6"><h3 className="font-display text-xl font-bold">{p.title}</h3><ul className="mt-4 space-y-3">{p.points.map((t) => <li key={t} className="flex gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{t}</li>)}</ul></div>
          </Reveal>)}</div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-brand-deep px-5 py-20 text-brand-foreground lg:px-8">
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
        <Parallax speed={-0.15} className="pointer-events-none absolute -left-20 bottom-0"><div className="glow-orb size-96 bg-brand" /></Parallax>
        <div className="relative mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Start with a pilot</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Apply for a 50-Tag Pilot or Bulk Quote</h2><p className="mt-4 text-sm leading-relaxed text-brand-foreground/75">Tell us about your community or venue. Our team will share co-branding options, pricing and a rollout plan.</p></Reveal>
          <Reveal delay={150}><LeadForm id="business-form" subject="instaKonnect — B2B pilot / bulk inquiry" fields={fields} title="B2B Inquiry" note="All fields are required." /></Reveal>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
