import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { type Product, products } from "@/data/products";

export function SpiritsPage() {
  const [selected, setSelected] = useState<Product | null>(null);

  const selectedIndex = selected
    ? products.findIndex((p) => p.id === selected.id)
    : -1;

  const step = (direction: number) => {
    if (!selected) return;
    const next =
      (selectedIndex + direction + products.length) % products.length;
    setSelected(products[next]);
  };

  return (
    <section
      data-ocid="page.spirits"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <div className="glow-orb pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-60" />

      <div className="relative text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          The Collection
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-gold-gradient sm:text-6xl">
          Our Spirits
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          A curated collection of flagship expressions from the Eston Roman
          distillery — each distilled slowly, blended with intent, and crafted
          to be savoured responsibly.
        </p>
      </div>

      <div
        data-ocid="product_list"
        className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            data-ocid={`product.item.${index + 1}`}
            aria-label={`View details for ${product.name}`}
            onClick={() => setSelected(product)}
            className="group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <ProductCard product={product} />
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-primary transition-smooth group-hover:gap-3">
              Discover
              <ArrowRight className="size-4" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.dialog
            data-ocid="product_detail_modal"
            open
            className="fixed inset-0 z-50 m-0 flex h-full w-full items-center justify-center bg-transparent p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label={`${selected.name} details`}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
              onKeyDown={(e) => {
                if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
                  setSelected(null);
                }
              }}
              role="button"
              tabIndex={-1}
              aria-label="Close details"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card relative w-full max-w-4xl overflow-hidden rounded-3xl"
            >
              <div className="glow-orb pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-50" />

              <Button
                variant="ghost"
                size="icon"
                data-ocid="product_detail.close_button"
                aria-label="Close details"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 text-muted-foreground hover:text-foreground"
              >
                <X className="size-5" />
              </Button>

              <div className="grid gap-0 md:grid-cols-2">
                <div className="relative flex items-center justify-center bg-card/40 p-10">
                  <div className="glow-orb absolute inset-6 rounded-full opacity-70" />
                  <img
                    src={selected.image}
                    alt={`${selected.name} ${selected.type} bottle`}
                    className="relative h-80 w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.7)]"
                  />
                </div>

                <div className="flex flex-col p-8 sm:p-10">
                  <p className="text-xs uppercase tracking-[0.25em] text-primary">
                    {selected.type}
                  </p>
                  <h2 className="mt-3 font-display text-4xl font-semibold text-gold-gradient">
                    {selected.name}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {selected.description}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Tasting Notes
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {selected.tastingNotes.map((note) => (
                        <li
                          key={note}
                          className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border/50 bg-card/50 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        ABV
                      </p>
                      <p className="mt-1 font-display text-2xl font-semibold text-foreground">
                        {selected.abv}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border/50 bg-card/50 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Serve
                      </p>
                      <p className="mt-1 text-sm leading-snug text-foreground">
                        {selected.serve}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-border/40 pt-6">
                    <Button
                      variant="outline"
                      data-ocid="product_detail.prev_button"
                      onClick={() => step(-1)}
                      className="gap-2"
                    >
                      <ArrowLeft className="size-4" />
                      Prev
                    </Button>
                    <span className="text-xs tracking-[0.2em] text-muted-foreground">
                      {selectedIndex + 1} / {products.length}
                    </span>
                    <Button
                      variant="outline"
                      data-ocid="product_detail.next_button"
                      onClick={() => step(1)}
                      className="gap-2"
                    >
                      Next
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.dialog>
        )}
      </AnimatePresence>
    </section>
  );
}
