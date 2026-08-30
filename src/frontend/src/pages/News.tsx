import { CalendarDays, Clock3 } from "lucide-react";

import { type NewsArticle, news } from "@/data/news";

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function NewsCard({ article, index }: { article: NewsArticle; index: number }) {
  return (
    <article
      data-ocid={`news.item.${index}`}
      className="glass-card group flex flex-col rounded-2xl p-7 shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="flex items-center justify-between gap-4">
        <span
          data-ocid={`news.category.${index}`}
          className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary"
        >
          {article.category}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock3 className="size-3.5" aria-hidden="true" />
          {article.readTime}
        </span>
      </div>

      <h2 className="mt-6 font-display text-2xl font-semibold leading-snug text-foreground transition-smooth group-hover:text-gold-gradient">
        {article.title}
      </h2>

      <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>

      <div className="mt-7 flex items-center gap-2 border-t border-border/60 pt-5 text-sm text-muted-foreground">
        <CalendarDays className="size-4 text-primary" aria-hidden="true" />
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </div>
    </article>
  );
}

export function NewsPage() {
  return (
    <section
      data-ocid="page.news"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="glow-orb pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full"
      />

      <div className="relative max-w-3xl">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Journal
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-gold-gradient sm:text-6xl">
          News & Stories
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Stories from the distillery, our craft, and the world of Eston Roman.
          From the first pour of a new single malt to the coastal botanicals
          that shape our gin — this is the journal of a Goa distillery told
          slowly.
        </p>
      </div>

      <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {news.map((article, index) => (
          <NewsCard key={article.id} article={article} index={index} />
        ))}
      </div>
    </section>
  );
}
