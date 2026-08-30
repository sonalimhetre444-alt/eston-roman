import {
  Award,
  Factory,
  FlaskConical,
  Gem,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Warehouse,
} from "lucide-react";
import { motion } from "motion/react";

const corporateEntities = [
  {
    icon: Factory,
    name: "Eston Roman Brewery and Distillery Pvt. Ltd.",
    role: "Manufacturing & Blending",
    description:
      "The beating heart of the house — a modern brewing and distillation facility where grain is malted, fermented, and distilled into characterful spirits, then refined through meticulous blending.",
  },
  {
    icon: Gem,
    name: "Eston Roman Beverages Pvt. Ltd.",
    role: "Brand Management & Distribution",
    description:
      "The custodians of the Eston Roman name — stewarding brand identity, marketing, and the nationwide distribution network that carries our spirits from Goa to discerning tables across India.",
  },
  {
    icon: Warehouse,
    name: "Eston Roman Trading Pvt. Ltd.",
    role: "Commercial Supply & Logistics",
    description:
      "The commercial engine — managing procurement, supply chains, and logistics so that every bottle arrives in perfect condition, on time, wherever it is poured.",
  },
];

const qualityPillars = [
  {
    icon: ShieldCheck,
    title: "Strict Compliance",
    description:
      "Every stage of production adheres to rigorous regulatory and quality standards, from sourcing to bottling, so each release is safe, consistent, and trustworthy.",
  },
  {
    icon: Leaf,
    title: "Premium Natural Ingredients",
    description:
      "We begin with the finest natural grains and botanicals, selected for provenance and purity, and let honest ingredients carry the flavour of the spirit.",
  },
  {
    icon: FlaskConical,
    title: "Refined Blending",
    description:
      "Master blenders coax balance and depth, marrying aged components into a harmonious whole that is greater than the sum of its parts.",
  },
];

const facilityHighlights = [
  {
    label: "Location",
    value: "Kundaim Industrial Estate, Ponda, South Goa",
  },
  {
    label: "Plot No.",
    value: "195",
  },
  {
    label: "PIN Code",
    value: "403115",
  },
  {
    label: "Discipline",
    value: "Brewing & Distillation",
  },
];

export function AboutPage() {
  return (
    <div data-ocid="page.about" className="relative overflow-hidden">
      {/* Ambient glow orbs */}
      <div
        aria-hidden
        className="glow-orb pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[720px] -translate-x-1/2"
      />
      <div
        aria-hidden
        className="glow-orb pointer-events-none absolute top-[60%] -right-40 h-[420px] w-[560px]"
      />

      {/* Hero — brand story & heritage */}
      <section className="relative mx-auto max-w-6xl px-4 pt-24 pb-16 text-center sm:px-6 sm:pt-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.3em] text-primary"
        >
          Our Story &amp; Heritage
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mx-auto mt-5 max-w-3xl font-display text-5xl font-semibold leading-tight text-gold-gradient sm:text-6xl"
        >
          Crafting Modern Spirits with Indian Character
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          Eston Roman is a contemporary Indian craft house born in Goa — where
          the warmth of the coast meets the discipline of modern distillation.
          We honour tradition while embracing innovation, crafting spirits that
          carry a distinctly Indian soul.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-10 flex max-w-md items-center gap-4"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/60" />
          <Sparkles className="size-4 text-primary" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/60" />
        </motion.div>
      </section>

      {/* The Range — enhanced real product showcase */}
      <section
        data-ocid="section.range"
        className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            The Range
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-gold-gradient sm:text-5xl">
            A House of Distinctive Spirits
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            From rich whiskies and aged brandy to sun-drenched tropical rums and
            crisp fruit vodkas, every Eston Roman expression carries the same
            obsession with craft.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              src: "/assets/generated/bottle-jaipur-whisky.dim_600x800.png",
              alt: "Jaipur Whisky bottle",
              label: "Jaipur Whisky",
            },
            {
              src: "/assets/generated/bottle-citrus-limon.dim_600x800.png",
              alt: "Eston Roman Citrus Limon rum bottle",
              label: "Citrus Limon",
            },
            {
              src: "/assets/generated/bottle-mango-chilli-rum.dim_600x800.png",
              alt: "Eston Mango Chilli rum bottle",
              label: "Mango Chilli",
            },
            {
              src: "/assets/generated/bottle-eston-mist.dim_600x800.png",
              alt: "Eston Mist Coffee Rum gift set",
              label: "Eston Mist",
            },
            {
              src: "/assets/generated/bottle-molten-spice.dim_600x800.png",
              alt: "Eston Molten Spice Cinnamon Whisky gift set",
              label: "Molten Spice",
            },
            {
              src: "/assets/generated/bottle-broken-heart.dim_600x800.png",
              alt: "Broken Heart Green Apple Vodka bottle",
              label: "Broken Heart",
            },
          ].map((item) => (
            <motion.div
              key={item.src}
              data-ocid={`range.item.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="glass-card flex flex-col items-center rounded-2xl p-4 text-center transition-smooth hover:border-primary/40"
            >
              <div className="relative flex h-40 w-full items-center justify-center">
                <div className="glow-orb absolute inset-0 rounded-full opacity-70" />
                <img
                  src={item.src}
                  alt={item.alt}
                  className="relative h-36 w-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.6)]"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-xs font-medium tracking-wide text-foreground">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Manufacturing & Distillation */}
      <section
        data-ocid="section.manufacturing"
        className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="glass-card overflow-hidden rounded-2xl shadow-elevated">
              <img
                src="/assets/generated/distillery-hero.dim_1200x800.png"
                alt="Copper pot stills and stainless steel brewing vessels glowing with warm gold light inside the Eston Roman distillery at Kundaim, Goa"
                className="aspect-[3/2] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="glow-orb pointer-events-none absolute -inset-6 -z-10" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              Manufacturing &amp; Distillation
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
              Modern Craft, Rooted in Goa
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Our production home sits at Plot No. 195, Kundaim Industrial
              Estate, Ponda, South Goa — a state-of-the-art facility where
              contemporary brewing and distillation infrastructure meets
              time-honoured craft. Here, premium grains are malted, fermented,
              and slowly distilled in copper and stainless steel, then refined
              through patient blending.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every vessel, valve, and still is engineered for precision and
              consistency, allowing our distillers to coax out the depth and
              character that define the Eston Roman signature.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4">
              {facilityHighlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-xl p-4 transition-smooth hover:border-primary/40"
                >
                  <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
                    <MapPin className="size-3.5" />
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Corporate Entities */}
      <section
        data-ocid="section.corporate"
        className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6"
      >
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Corporate Entities
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-gold-gradient sm:text-5xl">
            One House, Three Pillars
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Eston Roman operates as a family of specialised companies, each
            mastering its craft so the whole house can excel — from grain to
            glass.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {corporateEntities.map((entity, index) => (
            <motion.article
              key={entity.name}
              data-ocid={`corporate.card.${index + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card flex flex-col rounded-2xl p-7 shadow-subtle transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated"
            >
              <div className="flex size-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <entity.icon className="size-6" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                {entity.role}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground">
                {entity.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {entity.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Quality Commitment */}
      <section
        data-ocid="section.quality"
        className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6"
      >
        <div className="glass-card relative overflow-hidden rounded-3xl p-8 shadow-elevated sm:p-12">
          <div
            aria-hidden
            className="glow-orb pointer-events-none absolute -top-24 -right-24 h-72 w-72"
          />
          <div className="relative">
            <div className="flex items-center gap-3">
              <Award className="size-6 text-primary" />
              <p className="text-xs uppercase tracking-[0.3em] text-primary">
                Quality Commitment
              </p>
            </div>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold text-foreground sm:text-5xl">
              Uncompromising, From Grain to Glass
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Quality is not a department at Eston Roman — it is a discipline
              woven into every decision. We hold ourselves to the highest
              standards of compliance, source only premium natural ingredients,
              and refine every blend until it is worthy of the name.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {qualityPillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  data-ocid={`quality.pillar.${index + 1}`}
                  className="rounded-2xl border border-border/60 bg-background/40 p-6 transition-smooth hover:border-primary/40"
                >
                  <pillar.icon className="size-7 text-primary" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
