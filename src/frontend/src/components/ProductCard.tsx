import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      data-ocid="product_card"
      className="glass-card group flex flex-col items-center rounded-2xl p-6 text-center transition-smooth hover:border-primary/40"
    >
      <div className="relative flex h-56 w-full items-center justify-center">
        <div className="glow-orb absolute inset-0 rounded-full opacity-70 transition-opacity group-hover:opacity-100" />
        <img
          src={product.image}
          alt={`${product.name} ${product.type} bottle`}
          className="relative h-52 w-auto object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-y-1"
          loading="lazy"
        />
      </div>

      <p className="mt-4 text-xs uppercase tracking-[0.25em] text-primary">
        {product.type}
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
        {product.name}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {product.description}
      </p>

      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {product.tastingNotes.map((note) => (
          <li
            key={note}
            className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground"
          >
            {note}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex w-full items-center justify-between border-t border-border/40 pt-4">
        <span className="text-sm font-medium text-foreground">
          {product.abv} ABV
        </span>
        <span className="text-xs text-muted-foreground">{product.serve}</span>
      </div>
    </article>
  );
}
