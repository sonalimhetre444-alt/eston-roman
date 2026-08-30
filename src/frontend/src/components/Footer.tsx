import { Link } from "@tanstack/react-router";
import { Check, Instagram, Loader2, Mail } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSubscribeNewsletter } from "@/lib/backend";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Spirits", to: "/spirits" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Find in Goa", to: "/find-in-goa" },
  { label: "News", to: "/news" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const newsletter = useSubscribeNewsletter();

  const canSubmit = email.trim() !== "";

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || newsletter.isPending) return;

    const captured = email.trim();
    // Clear the draft synchronously before the mutation settles.
    setEmail("");
    setSubscribed(false);

    newsletter.mutate(captured, {
      onSuccess: () => setSubscribed(true),
      onError: () => {
        // Restore the draft unless the user has already typed something newer.
        setEmail((current) => (current === "" ? captured : current));
      },
    });
  }

  return (
    <footer data-ocid="footer" className="border-t border-border/60 bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Newsletter signup */}
        <div
          data-ocid="footer.newsletter"
          className="glass-card relative overflow-hidden rounded-2xl p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="glow-orb pointer-events-none absolute -right-16 -top-16 h-64 w-64"
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">
                The Cellar List
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-gold-gradient">
                Join the Mailing List
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Be the first to hear about new releases, limited bottlings, and
                private tastings from the Eston Roman cellar.
              </p>
            </div>

            {subscribed ? (
              <div
                data-ocid="footer.newsletter.success_state"
                className="rounded-xl border border-primary/30 bg-primary/10 p-6 text-center"
              >
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                  Welcome to the list.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  You are subscribed. We look forward to sharing our next
                  release with you.
                </p>
              </div>
            ) : (
              <form
                data-ocid="footer.newsletter.form"
                onSubmit={handleSubscribe}
                className="space-y-3"
              >
                <div className="space-y-2">
                  <Label htmlFor="footer-newsletter-email">Email address</Label>
                  <Input
                    id="footer-newsletter-email"
                    data-ocid="footer.newsletter.email_input"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>

                {newsletter.isError ? (
                  <p
                    data-ocid="footer.newsletter.error_state"
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                  >
                    Something went wrong subscribing you. Please try again.
                  </p>
                ) : null}

                <Button
                  type="submit"
                  data-ocid="footer.newsletter.submit_button"
                  className="w-full sm:w-auto"
                  disabled={!canSubmit || newsletter.isPending}
                >
                  {newsletter.isPending ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Subscribing…
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 size-4" />
                      Subscribe
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.18em] text-foreground">
              ESTON&nbsp;ROMAN
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A luxury contemporary Indian craft distillery from Goa. Bespoke
              malt spirits, distilled slowly and savoured responsibly.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    data-ocid={`footer.link.${link.to === "/" ? "home" : link.to.slice(1)}`}
                    className="text-sm text-muted-foreground transition-smooth hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Follow Us
            </p>
            <a
              href="https://www.instagram.com/eston.roman"
              target="_blank"
              rel="noreferrer"
              data-ocid="footer.social.instagram"
              className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-smooth hover:text-primary"
            >
              <Instagram className="size-4" />
              @eston.roman
            </a>
            <a
              href="mailto:estonroman24@gmail.com"
              data-ocid="footer.email_link"
              className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-smooth hover:text-primary"
            >
              <Mail className="size-4" />
              estonroman24@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border/40 pt-6">
          <p className="text-center text-xs tracking-wide text-muted-foreground">
            Drink Responsibly. Please enjoy Eston Roman spirits in moderation.
          </p>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
