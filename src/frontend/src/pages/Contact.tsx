import { Instagram, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

import { ContactCategory } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { type InquiryInput, useSubmitInquiry } from "@/lib/backend";

const categoryOptions: { value: ContactCategory; label: string }[] = [
  { value: ContactCategory.Distributor, label: "Distributor Partnerships" },
  { value: ContactCategory.Retail, label: "Retail Inquiries" },
  { value: ContactCategory.Media, label: "Media & Press" },
  { value: ContactCategory.General, label: "General Feedback" },
];

const addressLines = [
  "Plot No. 195, Kundaim Industrial Estate",
  "Ponda, South Goa, GA – 403115",
  "India",
];

export function ContactPage() {
  const [category, setCategory] = useState<ContactCategory | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const inquiry = useSubmitInquiry();

  const canSubmit =
    category !== "" &&
    name.trim() !== "" &&
    email.trim() !== "" &&
    message.trim() !== "";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || inquiry.isPending) return;

    const payload: InquiryInput = {
      category: category as ContactCategory,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    // Clear the draft synchronously before the mutation settles.
    setCategory("");
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);

    inquiry.mutate(payload, {
      onSuccess: () => setSubmitted(true),
      onError: () => {
        // Restore the draft unless the user has already typed something newer.
        setCategory((current) => (current === "" ? payload.category : current));
        setName((current) => (current === "" ? payload.name : current));
        setEmail((current) => (current === "" ? payload.email : current));
        setMessage((current) => (current === "" ? payload.message : current));
      },
    });
  }

  return (
    <section data-ocid="page.contact" className="relative overflow-hidden">
      {/* Ambient glow behind the hero */}
      <div
        aria-hidden="true"
        className="glow-orb pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Get in Touch
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-gold-gradient sm:text-6xl">
            Contact &amp; Distribution
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Whether you are a distributor, retailer, member of the press, or a
            curious connoisseur — our team in Goa would love to hear from you.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Left column: address + socials */}
          <div className="space-y-8 lg:col-span-2">
            {/* Address card */}
            <div
              data-ocid="contact.address_card"
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <MapPin className="size-5" />
                </span>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Our Distillery
                </h2>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="mt-1 flex flex-col items-center">
                  <span className="size-3 rounded-full bg-primary shadow-[0_0_12px_oklch(0.75_0.14_90/0.8)]" />
                  <span className="mt-1 h-16 w-px bg-gradient-to-b from-primary/60 to-transparent" />
                </div>
                <address className="not-italic text-base leading-relaxed text-muted-foreground">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="mt-6 border-t border-border/50 pt-5">
                <p className="text-xs uppercase tracking-[0.2em] text-primary">
                  Email
                </p>
                <a
                  href="mailto:estonroman24@gmail.com"
                  data-ocid="contact.email_link"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-smooth hover:text-primary"
                >
                  <Mail className="size-4 text-primary" />
                  estonroman24@gmail.com
                </a>
              </div>

              <div className="mt-6 border-t border-border/50 pt-5">
                <p className="text-xs uppercase tracking-[0.2em] text-primary">
                  Visiting
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Tastings and distillery visits are by appointment. Please use
                  the inquiry form to arrange a visit with our hospitality team.
                </p>
              </div>
            </div>

            {/* Social card */}
            <div
              data-ocid="contact.social_card"
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Instagram className="size-5" />
                </span>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Follow Along
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Behind-the-scenes distilling, new releases, and events from the
                Eston Roman cellar.
              </p>
              <a
                href="https://www.instagram.com/eston.roman"
                target="_blank"
                rel="noreferrer"
                data-ocid="contact.social.instagram"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-smooth hover:bg-primary/20"
              >
                <Instagram className="size-4" />
                @eston.roman
              </a>
            </div>
          </div>

          {/* Right column: inquiry form */}
          <div className="lg:col-span-3">
            <div
              data-ocid="contact.form_card"
              className="glass-card rounded-2xl p-8 sm:p-10"
            >
              <h2 className="font-display text-3xl font-semibold text-foreground">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us how we can help. We typically respond within two
                business days.
              </p>

              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="mt-8 rounded-xl border border-primary/30 bg-primary/10 p-6 text-center"
                >
                  <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Send className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                    Thank you, {name || "friend"}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Your inquiry has been received. Our team will be in touch
                    with you shortly.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    data-ocid="contact.send_another_button"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Inquiry
                  </Button>
                </div>
              ) : (
                <form
                  data-ocid="contact.form"
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="contact-category">Category</Label>
                    <Select
                      value={category}
                      onValueChange={(value) =>
                        setCategory(value as ContactCategory)
                      }
                    >
                      <SelectTrigger
                        id="contact-category"
                        data-ocid="contact.category_select"
                        className="w-full"
                      >
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categoryOptions.map((option) => (
                          <SelectItem
                            key={option.value}
                            value={option.value}
                            data-ocid={`contact.category_option.${option.value.toLowerCase()}`}
                          >
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contact-name">Name</Label>
                      <Input
                        id="contact-name"
                        data-ocid="contact.name_input"
                        placeholder="Your full name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        data-ocid="contact.email_input"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.message_textarea"
                      placeholder="How can we help?"
                      rows={6}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                    />
                  </div>

                  {inquiry.isError ? (
                    <p
                      data-ocid="contact.error_state"
                      className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                      Something went wrong sending your inquiry. Please try
                      again.
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="w-full sm:w-auto"
                    disabled={!canSubmit || inquiry.isPending}
                  >
                    {inquiry.isPending ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 size-4" />
                        Send Inquiry
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
