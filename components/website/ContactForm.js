"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Send, CheckCircle2 } from "lucide-react";
import { Input, Select, Textarea } from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { isEmail, isPhone } from "@/lib/utils";

const SUBJECTS = [
  "General enquiry",
  "New booking",
  "Existing booking",
  "Corporate / long-term rental",
  "Billing or deposit",
  "Feedback or complaint",
];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  subject: SUBJECTS[0],
  message: "",
};

export default function ContactForm() {
  const { toast } = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please tell us your name";
    if (!form.email.trim()) next.email = "An email address is required";
    else if (!isEmail(form.email)) next.email = "That email does not look right";
    if (form.phone && !isPhone(form.phone))
      next.phone = "Enter a valid 10-digit Indian mobile number";
    if (!form.message.trim()) next.message = "Let us know how we can help";
    else if (form.message.trim().length < 12)
      next.message = "A little more detail helps us answer properly";

    setErrors(next);
    if (Object.keys(next).length) {
      toast({
        title: "Check the highlighted fields",
        variant: "warning",
      });
      return;
    }

    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm(EMPTY);
      toast({
        title: "Message sent",
        description: "Our team replies within one working hour, 7 AM to 11 PM.",
      });
    }, 800);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center rounded-card border border-line bg-surface px-6 py-14 text-center"
      >
        <span className="grid size-16 place-items-center rounded-full bg-success-soft">
          <CheckCircle2 className="size-8 text-success" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-[22px] font-extrabold text-ink">
          Thanks — message received
        </h2>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
          Someone from the DriveOn team will be in touch within one working hour.
          For anything urgent, call us directly or send a WhatsApp message.
        </p>
        <Button
          variant="outline"
          size="md"
          className="mt-7"
          onClick={() => setSent(false)}
        >
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-card border border-line bg-surface"
      aria-label="Contact form"
    >
      <div className="border-b border-line px-5 py-4 sm:px-6">
        <h2 className="text-[17px] font-bold text-ink">Send us a message</h2>
        <p className="mt-1 text-[12.5px] text-muted">
          We reply within one working hour, every day from 7 AM to 11 PM.
        </p>
      </div>

      <div className="grid gap-4 px-5 py-5 sm:grid-cols-2 sm:px-6">
        <Input
          label="Full name"
          icon={User}
          placeholder="e.g. Ishita Rao"
          value={form.name}
          onChange={set("name")}
          error={errors.name}
          required
          autoComplete="name"
        />
        <Input
          type="email"
          label="Email address"
          icon={Mail}
          placeholder="you@example.com"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          required
          autoComplete="email"
        />
        <Input
          type="tel"
          label="Phone (optional)"
          icon={Phone}
          placeholder="98200 00000"
          value={form.phone}
          onChange={set("phone")}
          error={errors.phone}
          autoComplete="tel"
        />
        <Select
          label="Subject"
          value={form.subject}
          onChange={set("subject")}
          options={SUBJECTS}
        />
        <div className="sm:col-span-2">
          <Textarea
            label="How can we help?"
            placeholder="Tell us the dates, the car you are interested in, or the booking reference you are calling about."
            value={form.message}
            onChange={set("message")}
            error={errors.message}
            rows={5}
            required
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-cream px-5 py-4 sm:px-6">
        <p className="text-[12px] text-muted">
          This is a frontend demo — nothing is actually transmitted.
        </p>
        <Button type="submit" variant="primary" size="md" icon={Send} loading={sending}>
          {sending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
