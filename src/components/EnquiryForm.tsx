"use client";

import { AnimatePresence, m } from "framer-motion";
import { Mail } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import {
  enquiryToText,
  intakeOptions,
  topics,
  TRAINING_TOPIC,
  validateEnquiry,
  type EnquiryValues,
} from "@/lib/enquiry";
import { mailtoLink, site, whatsappLink } from "@/lib/site";

type Status = "idle" | "submitting" | "sent" | "handoff" | "error";

const field =
  "w-full border-0 border-b bg-transparent px-0 py-2.5 text-paper placeholder:text-paper/40 transition-colors focus:border-paper focus:outline-none";
const label = "t-label block text-paper/60";
const errorText = "mt-1.5 text-sm text-[#f0b9a8]";

export function EnquiryForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<EnquiryValues>({ topic: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const training = values.topic === TRAINING_TOPIC;
  const email = training ? site.emails.training : site.emails.studio;
  const text = enquiryToText(values);

  // Links such as "Request the brochure" carry data-topic to preselect the topic.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLElement>("[data-topic]");
      if (link?.dataset.topic) setValues((v) => ({ ...v, topic: link.dataset.topic! }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const update = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = new FormData(e.currentTarget).get("company")?.toString() ?? "";
    const errs = validateEnquiry(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ values: { ...values, company: honeypot } }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.status === "sent" || data.status === "handoff") setStatus(data.status);
      else if (data.status === "invalid" && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
      } else {
        setServerMessage(data.message ?? "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setServerMessage("We couldn’t reach the server.");
      setStatus("error");
    }
  };

  const handoff = (
    <div className="mt-5 flex flex-wrap gap-3">
      <a
        href={whatsappLink(text)}
        target="_blank"
        rel="noopener noreferrer"
        className="t-ui inline-flex h-11 items-center gap-2.5 bg-paper px-5 text-ink transition-colors hover:bg-white"
      >
        <WhatsAppIcon className="size-4" /> Send via WhatsApp
      </a>
      <a
        href={mailtoLink(email, training ? "Pilates Teacher Training enquiry" : "Hello Bali Pilates Plus", text)}
        className="t-ui inline-flex h-11 items-center gap-2.5 border border-paper/50 px-5 transition-colors hover:bg-paper hover:text-ink"
      >
        <Mail aria-hidden strokeWidth={1.5} className="size-4" /> Send by email
      </a>
    </div>
  );

  const describe = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${id}-${name}-error` } : {});
  const errorFor = (name: string) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className={errorText}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" || status === "handoff" ? (
        <m.div
          key="done"
          role="status"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex h-full flex-col justify-center"
        >
          <p className="text-2xl font-light uppercase tracking-tight">
            {status === "sent" ? "Thank you — message received." : "Your message is ready."}
          </p>
          <p className="mt-2 max-w-md text-paper/70">
            {status === "sent"
              ? "We’ll reply as soon as we can."
              : "Choose how to send it — your details are already filled in."}
          </p>
          {status === "handoff" && handoff}
          <button
            type="button"
            onClick={() => {
              setValues({ topic: "" });
              setStatus("idle");
            }}
            className="link-draw t-ui mt-6 self-start text-paper/70"
          >
            Write another message
          </button>
        </m.div>
      ) : (
        <m.form
          key="form"
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-label="Send the studio a message"
          className="relative grid grid-cols-2 gap-x-6 gap-y-5 lg:[@media(max-height:50rem)]:gap-y-3"
        >
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor={`${id}-name`} className={label}>
              Name
            </label>
            <input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              value={values.name ?? ""}
              onChange={(e) => update("name", e.target.value)}
              className={cn(field, errors.name ? "border-[#f0b9a8]" : "border-paper/30")}
              {...describe("name")}
            />
            {errorFor("name")}
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor={`${id}-email`} className={label}>
              Email
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email ?? ""}
              onChange={(e) => update("email", e.target.value)}
              className={cn(field, errors.email ? "border-[#f0b9a8]" : "border-paper/30")}
              {...describe("email")}
            />
            {errorFor("email")}
          </div>
          <div className={cn("col-span-2", training && "sm:col-span-1")}>
            <label htmlFor={`${id}-topic`} className={label}>
              Topic
            </label>
            <select
              id={`${id}-topic`}
              name="topic"
              value={values.topic ?? ""}
              onChange={(e) => update("topic", e.target.value)}
              className={cn(field, "[&>option]:text-ink", errors.topic ? "border-[#f0b9a8]" : "border-paper/30")}
              {...describe("topic")}
            >
              <option value="" disabled>
                Choose a topic
              </option>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {errorFor("topic")}
          </div>
          {training && (
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor={`${id}-intake`} className={label}>
                Preferred intake
              </label>
              <select
                id={`${id}-intake`}
                name="intake"
                value={values.intake ?? ""}
                onChange={(e) => update("intake", e.target.value)}
                className={cn(field, "[&>option]:text-ink", errors.intake ? "border-[#f0b9a8]" : "border-paper/30")}
                {...describe("intake")}
              >
                <option value="" disabled>
                  Choose an intake
                </option>
                {intakeOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              {errorFor("intake")}
            </div>
          )}
          <div className="col-span-2">
            <label htmlFor={`${id}-message`} className={label}>
              Message
            </label>
            <textarea
              id={`${id}-message`}
              name="message"
              rows={3}
              value={values.message ?? ""}
              onChange={(e) => update("message", e.target.value)}
              placeholder={training ? "Your Pilates practice and any questions" : "How can we help?"}
              className={cn(field, "resize-none lg:[@media(max-height:50rem)]:h-14", errors.message ? "border-[#f0b9a8]" : "border-paper/30")}
              {...describe("message")}
            />
            {errorFor("message")}
          </div>

          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={`${id}-company`}>Company</label>
            <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
          </div>

          {status === "error" && (
            <div role="alert" className="col-span-2 border-l-2 border-[#f0b9a8] pl-4">
              <p>{serverMessage} Please send it directly:</p>
              {handoff}
            </div>
          )}

          <div className="col-span-2 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-paper/60">
              {training ? "We’ll send the brochure and a discovery-call invite." : `Or WhatsApp ${site.phoneDisplay}`}
            </p>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="t-ui inline-flex h-11 items-center bg-paper px-6 text-ink transition-colors hover:bg-white disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send message"}
            </button>
          </div>
        </m.form>
      )}
    </AnimatePresence>
  );
}
