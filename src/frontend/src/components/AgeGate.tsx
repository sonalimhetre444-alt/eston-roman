import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "eston-roman-age-verified";

type AgeStatus = "pending" | "verified" | "blocked";

export function AgeGate() {
  const [status, setStatus] = useState<AgeStatus>("pending");

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "true") {
      setStatus("verified");
    }
  }, []);

  const confirm = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setStatus("verified");
  };

  const decline = () => {
    setStatus("blocked");
  };

  if (status === "verified") {
    return null;
  }

  return (
    <dialog
      open
      data-ocid="age_gate"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-50 m-auto flex h-full w-full items-center justify-center bg-transparent p-4 backdrop-blur-sm"
    >
      <div className="glass-card w-full max-w-md rounded-2xl p-8 text-center shadow-elevated">
        {status === "blocked" ? (
          <>
            <p className="font-display text-2xl font-semibold text-foreground">
              We're Sorry
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Eston Roman spirits are intended for adults of legal drinking age.
              Please return when you are of legal age to drink responsibly.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">
              Drink Responsibly
            </p>
          </>
        ) : (
          <>
            <p className="font-display text-3xl font-semibold tracking-[0.12em] text-gold-gradient">
              ESTON&nbsp;ROMAN
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Craft Spirits · Goa
            </p>
            <p
              id="age-gate-title"
              className="mt-6 font-display text-xl font-medium text-foreground"
            >
              Are you of legal drinking age?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              You must be 18 or older (21+ where applicable) to enter this site.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <Button
                data-ocid="age_gate.confirm_button"
                className="w-full"
                onClick={confirm}
              >
                I am 18 / 21+
              </Button>
              <Button
                data-ocid="age_gate.decline_button"
                variant="outline"
                className="w-full"
                onClick={decline}
              >
                I am underage
              </Button>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">
              Drink Responsibly
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}
