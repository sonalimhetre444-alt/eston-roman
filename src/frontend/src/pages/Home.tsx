import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const brandPillars = [
  {
    title: "Artisanal Craft",
    body: "Every Eston Roman spirit is distilled in small, deliberate batches — slow, patient, and obsessively refined by hand.",
  },
  {
    title: "Goan Heritage",
    body: "Rooted in Goa's centuries-old distillation culture, we honour local tradition while pushing the craft boldly forward.",
  },
  {
    title: "Modern Innovation",
    body: "From tropical fruit infusions to premium grain whiskies, we reimagine classic spirits for the contemporary palate.",
  },
];

const goaHighlights = [
  "Small-batch copper stills",
  "Locally sourced botanicals",
  "Goan tropical climate ageing",
  "Community-rooted craft",
];

export function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <div data-ocid="page.home">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        data-ocid="hero"
        className="relative flex min-h-[88vh] items-center justify-center overflow-hidden"
      >
        <div className="glow-orb absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="glow-orb absolute -left-24 top-16 h-72 w-72 rounded-full opacity-60" />
        <div className="glow-orb absolute -right-24 bottom-16 h-72 w-72 rounded-full opacity-60" />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-primary">
            Eston Roman · Craft Spirits · Goa
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-gold-gradient sm:text-7xl">
            Elevate Your Spirits
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Crafted with passion in the heart of Goa. Bespoke malt spirits,
            distilled slowly and savoured responsibly.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              data-ocid="hero.explore_button"
              className="group"
            >
              <Link to="/spirits">
                Explore Our Spirits
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              data-ocid="hero.find_button"
            >
              <Link to="/find-in-goa">
                <MapPin className="size-4" />
                Find in Goa
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Hero product showcase — enhanced real bottles */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
          className="relative z-10 mx-auto mt-16 max-w-5xl px-4 sm:px-6"
        >
          <div className="grid grid-cols-3 items-end gap-4 sm:gap-8">
            {[
              {
                src: "/assets/generated/bottle-citrus-limon.dim_600x800.png",
                alt: "Eston Roman Citrus Limon rum bottle",
                className: "h-40 sm:h-64",
              },
              {
                src: "/assets/generated/bottle-jaipur-whisky.dim_600x800.png",
                alt: "Jaipur Whisky bottle",
                className: "h-52 sm:h-80",
              },
              {
                src: "/assets/generated/bottle-mango-chilli-rum.dim_600x800.png",
                alt: "Eston Mango Chilli rum bottle",
                className: "h-40 sm:h-64",
              },
            ].map((item) => (
              <div
                key={item.src}
                className="relative flex items-end justify-center"
              >
                <div className="glow-orb absolute inset-0 rounded-full opacity-70" />
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`relative ${item.className} w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.7)]`}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Brand Story ──────────────────────────────────────── */}
      <section
        data-ocid="brand_story"
        className="border-t border-border/40 bg-card/40 py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">
              The Craft Spirits
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
              A Legacy of{" "}
              <span className="text-gold-gradient">Artisanal Craft</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Eston Roman is a luxury contemporary Indian craft distillery born
              from Goa's rich distillation heritage. We blend time-honoured
              technique with modern beverage innovation to create spirits that
              are as refined as they are distinctive.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {brandPillars.map((pillar, index) => (
              <motion.article
                key={pillar.title}
                data-ocid={`brand_story.card.${index + 1}`}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8 transition-smooth hover:border-primary/40"
              >
                <Sparkles className="size-6 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Spirits ─────────────────────────────────── */}
      <section
        data-ocid="featured_spirits"
        className="relative overflow-hidden py-24"
      >
        <div className="glow-orb absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full opacity-50" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.35em] text-primary">
                The Collection
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
                Featured <span className="text-gold-gradient">Spirits</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                A curated collection of flagship expressions, each distilled
                with intention — from rich whiskies to sun-drenched tropical
                rums.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              data-ocid="featured_spirits.view_all_button"
            >
              <Link to="/spirits">
                View All Spirits
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                data-ocid={`featured_spirits.item.${index + 1}`}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Goan Roots ───────────────────────────────────────── */}
      <section
        data-ocid="goan_roots"
        className="border-t border-border/40 bg-card/40 py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-primary">
              Goan Roots
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
              Distilled in the{" "}
              <span className="text-gold-gradient">Heart of Goa</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our spirits are crafted at our Kundaim facility in Ponda, Goa — a
              region steeped in a centuries-old culture of distillation. From
              the tropical climate that shapes our ageing to the local spirit
              culture that inspires every recipe, Goa is woven into every
              bottle.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {goaHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              asChild
              data-ocid="goan_roots.learn_button"
              className="mt-10"
            >
              <Link to="/about">
                Discover Our Story
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <div className="glow-orb absolute inset-0 rounded-full opacity-70" />
            <div className="glass-card relative overflow-hidden rounded-2xl p-8 text-center">
              <p className="font-display text-6xl font-semibold text-gold-gradient">
                Kundaim
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Ponda · Goa
              </p>
              <div className="mt-8 border-t border-border/40 pt-8">
                <p className="font-display text-2xl font-medium text-foreground">
                  Where Heritage Meets Innovation
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Our state-of-the-art facility honours the region's
                  distillation legacy while embracing modern craft — a
                  celebration of Goan spirit culture in every pour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
