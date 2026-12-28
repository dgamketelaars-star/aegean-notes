import { useState, type FormEvent } from "react";

const Newsletter = ({ compact = false }: { compact?: boolean }) => {
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    setState(/^\S+@\S+\.\S+$/.test(email) ? "done" : "error");
  };

  const id = compact ? "newsletter-email-side" : "newsletter-email";

  return (
    <div className={compact ? "rounded-sm border border-border p-6" : ""}>
      <h2 className={compact ? "text-lg font-bold" : "section-title"}>A letter from Greece</h2>
      <p className="mt-2 max-w-[48ch] text-muted-foreground">
        One email a month with new stories and a few things I’ve loved lately. No spam.
      </p>
      {state === "done" ? (
        <p role="status" className="mt-5 text-sm">
          <strong>Thank you!</strong> You’re on the list. (This is a portfolio demo, so nothing was stored.)
        </p>
      ) : (
        <form noValidate onSubmit={onSubmit} className={compact ? "mt-5 space-y-3" : "mt-6 flex max-w-lg flex-col gap-3 sm:flex-row"}>
          <div className="flex-1">
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <input
              id={id}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="field"
              aria-invalid={state === "error" || undefined}
              aria-describedby={state === "error" ? `${id}-error` : undefined}
              onChange={() => state === "error" && setState("idle")}
            />
            {state === "error" && (
              <p id={`${id}-error`} className="field-error">
                Please enter a complete email address.
              </p>
            )}
          </div>
          <button type="submit" className={compact ? "btn-solid w-full" : "btn-solid min-h-[3.125rem]"}>
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
};

export default Newsletter;
