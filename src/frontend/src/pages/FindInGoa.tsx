import { MapPin, Store, Wine } from "lucide-react";

import { type Stockist, stockists } from "@/data/stockists";

const typeIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  "Boutique Spirits Store": Store,
  "Premium Retail": Store,
  "Craft Spirits Retail": Store,
  "Luxury Hotel Bar & Retail": Wine,
  "Fine Wine & Spirits": Wine,
  "Beachside Bar & Retail": Wine,
};

function StockistCard({
  stockist,
  index,
}: { stockist: Stockist; index: number }) {
  const Icon = typeIcon[stockist.type] ?? Store;

  return (
    <article
      data-ocid={`stockist.card.${index + 1}`}
      className="glass-card group relative flex flex-col overflow-hidden rounded-2xl p-7 shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-smooth group-hover:bg-primary/20">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-primary">
          {stockist.type}
        </span>
      </div>

      <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
        {stockist.name}
      </h3>

      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium uppercase tracking-[0.14em] text-secondary">
        <MapPin className="h-4 w-4" aria-hidden="true" />
        {stockist.area}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {stockist.address}
      </p>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </article>
  );
}

export function FindInGoaPage() {
  return (
    <section data-ocid="page.find_in_goa" className="relative overflow-hidden">
      {/* Ambient gold glow orbs */}
      <div
        aria-hidden="true"
        className="glow-orb pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full"
      />
      <div
        aria-hidden="true"
        className="glow-orb pointer-events-none absolute right-[-10rem] top-1/3 h-[24rem] w-[24rem] rounded-full opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
        {/* Intro */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Stockists · Goa
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-gold-gradient sm:text-6xl">
            Find in Goa
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            From the heritage lanes of Fontainhas to the sun-soaked beaches of
            the north, Eston Roman craft spirits are poured and stocked at a
            curated selection of boutiques, bars and fine retailers across Goa.
            Find the one nearest you.
          </p>
        </header>

        {/* Stockists grid */}
        <div
          data-ocid="stockist.list"
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {stockists.map((stockist, index) => (
            <StockistCard key={stockist.id} stockist={stockist} index={index} />
          ))}
        </div>

        {/* Closing note */}
        <div className="mt-16 rounded-2xl border border-primary/15 bg-card/40 p-8 text-center backdrop-blur-sm">
          <p className="font-display text-xl font-medium text-foreground">
            Can&apos;t find your nearest stockist?
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Our team is happy to point you to the closest Eston Roman retailer
            or arrange a private tasting. Reach out through the contact page and
            we&apos;ll be in touch.
          </p>
        </div>
      </div>
    </section>
  );
}
