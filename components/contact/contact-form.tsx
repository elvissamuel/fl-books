"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { createPublicGetInTouch } from "@/infrastructure/get-in-touch/get-in-touch-actions";
import { AnimatedMessage } from "@/components/feedback/animated-message";

const messageLimit = 200;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setNotice("");
    setError("");
    const result = await createPublicGetInTouch({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setPending(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setNotice("Your message has been sent.");
  }

  return (
    <form
      onSubmit={submit}
      className="w-full rounded-[16px] bg-white px-6 pt-8 pb-8 shadow-[4px_4px_250px_4px_rgba(0,0,0,0.1)] sm:px-8 sm:pt-10"
    >
      <h2 className="font-serif text-[26px] leading-[1.2] font-bold text-[#111111] sm:text-[32px]">Get In Touch With Us</h2>
      <div className="mt-4 flex flex-col gap-4">
        <Field label="Name" id="contact-name">
          <input
            id="contact-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            autoComplete="name"
            required
            className={inputClass}
          />
        </Field>
        <Field label="Email" id="contact-email">
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </Field>
        <Field label="Subject" id="contact-subject">
          <input
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Enter the subject"
            required
            className={inputClass}
          />
        </Field>
        <Field label="Message" id="contact-message">
          <div className="relative">
            <textarea
              id="contact-message"
              name="message"
              value={message}
              onChange={(event) => setMessage(event.target.value.slice(0, messageLimit))}
              placeholder="Text here"
              maxLength={messageLimit}
              required
              rows={5}
              className="h-[160px] w-full resize-none rounded-[10px] border border-[#000052]/[0.09] bg-white px-4 pt-4 pr-16 pb-10 text-[14px] leading-[1.45] text-[#111111] outline-none placeholder:text-[#878787] focus:border-brand"
            />
            <span className="pointer-events-none absolute bottom-4 left-4 text-[16px] leading-[1.45] text-[#878787]">
              {message.length}/{messageLimit}
            </span>
          </div>
        </Field>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-6 h-[43px] w-full rounded-[10px] bg-brand font-button text-[16px] leading-[25px] font-medium text-white transition-colors duration-300 ease-out hover:bg-brand-hover disabled:opacity-70"
      >
        {pending ? "Sending…" : "Lets Talk"}
      </button>
      <AnimatedMessage message={notice} className="mt-3 text-center text-[13px] text-brand" />
      <AnimatedMessage message={error} className="mt-3 text-center text-[13px] text-danger" />
    </form>
  );
}

const inputClass =
  "h-[52px] w-full rounded-[10px] border border-[#000052]/[0.09] bg-white px-4 text-[14px] text-[#111111] outline-none placeholder:text-[#878787] focus:border-brand";

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[16px] leading-[1.45] text-[#111111]">
        {label}
      </label>
      {children}
    </div>
  );
}
