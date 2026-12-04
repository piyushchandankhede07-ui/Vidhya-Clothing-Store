"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Product Availability");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    text: string;
  }>({ type: "idle", text: "" });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setStatus({ type: "error", text: "Please enter your name." });
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (message.trim().length < 10) {
      setStatus({
        type: "error",
        text: "Please enter a short message (at least 10 characters).",
      });
      return;
    }

    setStatus({
      type: "success",
      text: "Enquiry validated! Online message submission will be connected once store contact channels are finalized.",
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-ivory/10 bg-surface p-6 sm:p-8"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold text-ivory">
          Send an Enquiry
        </h2>
        <p className="mt-1 text-xs text-ivory-muted">
          Storefront UI preview — backend delivery will be enabled in a later
          phase.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-xs font-medium text-ivory-secondary"
          >
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className="rounded-md border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-muted focus:border-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-xs font-medium text-ivory-secondary"
          >
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="rounded-md border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-muted focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-topic"
          className="text-xs font-medium text-ivory-secondary"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          className="rounded-md border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
        >
          <option value="Product Availability">Product Availability</option>
          <option value="Men's Collection">Men&apos;s Collection</option>
          <option value="Women's Collection">Women&apos;s Collection</option>
          <option value="General Store Question">General Store Question</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-xs font-medium text-ivory-secondary"
        >
          Message <span className="text-gold">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask about sizes, fabrics, or product availability..."
          className="rounded-md border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-muted focus:border-gold focus:outline-none"
        />
      </div>

      <Button type="submit" fullWidth>
        Send Message
      </Button>

      <p
        role="status"
        aria-live="polite"
        className={`min-h-[1.25rem] text-center text-xs ${
          status.type === "error"
            ? "text-[#f08a8a]"
            : status.type === "success"
              ? "text-[#79c99e]"
              : "text-ivory-muted"
        }`}
      >
        {status.text}
      </p>
    </form>
  );
}
