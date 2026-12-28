import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const Contact = () => {
  useDocumentTitle("Contact");
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: Field) => String(d.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Please tell me your name.";
    if (!v("email")) next.email = "I need an email address to reply to you.";
    else if (!/^\S+@\S+\.\S+$/.test(v("email"))) next.email = "This email address looks incomplete, for example name@example.com.";
    if (v("message").length < 10) next.message = "Please write a message of at least a few words.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) return document.getElementById(first)?.focus();
    setSentTo(v("name").split(" ")[0]);
  };

  const props = (id: Field) => ({
    id,
    name: id,
    className: "field",
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });
  const Err = ({ id }: { id: Field }) =>
    errors[id] ? <p id={`${id}-error`} className="field-error">{errors[id]}</p> : null;

  return (
    <>
      <PageHeader title="Say hello">
        <p>Questions about Greece, a tip for a story, or just want to share your own island? I read every message.</p>
      </PageHeader>
      <div className="site max-w-2xl md:ml-0">
        {sentTo ? (
          <div role="status" className="rounded-sm border border-border p-8">
            <CheckCircle2 className="h-7 w-7" aria-hidden />
            <p className="mt-4 text-2xl font-bold">Thanks, {sentTo}!</p>
            <p className="mt-2 text-muted-foreground">
              Your message is in. This is a portfolio demo, so it wasn’t actually sent anywhere.
            </p>
            <button type="button" className="link mt-6 text-sm" onClick={() => setSentTo(null)}>
              Write another message
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">Name</label>
              <input {...props("name")} type="text" autoComplete="name" />
              <Err id="name" />
            </div>
            <div>
              <label htmlFor="email" className="field-label">Email</label>
              <input {...props("email")} type="email" autoComplete="email" />
              <Err id="email" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">Message</label>
              <textarea {...props("message")} rows={6} className="field resize-y" />
              <Err id="message" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="btn-solid">Send message</button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default Contact;
