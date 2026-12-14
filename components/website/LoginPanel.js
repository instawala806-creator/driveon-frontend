"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  ArrowRight,
  ShieldCheck,
  Info,
  LayoutDashboard,
} from "lucide-react";
import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import { Input, Checkbox } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { STORAGE_KEYS, writeStore } from "@/lib/storage";
import { isEmail, isPhone } from "@/lib/utils";

const TABS = [
  { id: "email", label: "Email" },
  { id: "phone", label: "Mobile OTP" },
];

export default function LoginPanel() {
  const router = useRouter();
  const { toast } = useToast();
  const [mode, setMode] = useState("email");
  const [form, setForm] = useState({ email: "", phone: "", remember: true });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (key) => (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (mode === "email") {
      if (!form.email.trim()) next.email = "Enter your email address";
      else if (!isEmail(form.email)) next.email = "That email does not look right";
    } else {
      if (!form.phone.trim()) next.phone = "Enter your mobile number";
      else if (!isPhone(form.phone))
        next.phone = "Enter a valid 10-digit Indian mobile number";
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    window.setTimeout(() => {
      writeStore(STORAGE_KEYS.session, {
        signedIn: true,
        identifier: mode === "email" ? form.email.trim() : form.phone.trim(),
        name: "Aarav Mehta",
      });
      setLoading(false);
      toast({
        title: "Signed in (demo)",
        description: "No real authentication runs in this frontend project.",
      });
      router.push("/my-bookings");
    }, 700);
  };

  return (
    <section className="py-12 sm:py-16">
      <Container size="narrow">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Form ------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-panel border border-line bg-surface p-6 shadow-card sm:p-8">
              <Logo href={null} />
              <h1 className="mt-7 text-[26px] leading-tight font-extrabold text-ink sm:text-[30px]">
                Welcome back
              </h1>
              <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                Sign in to see your bookings, rental history and saved searches.
              </p>

              <div className="mt-7">
                <Tabs
                  tabs={TABS}
                  value={mode}
                  onChange={setMode}
                  layoutId="login-tab"
                  className="w-full sm:w-auto"
                />
              </div>

              <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
                {mode === "email" ? (
                  <Input
                    type="email"
                    label="Email address"
                    icon={Mail}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={set("email")}
                    error={errors.email}
                    autoComplete="email"
                    required
                  />
                ) : (
                  <Input
                    type="tel"
                    label="Mobile number"
                    icon={Phone}
                    placeholder="98200 00000"
                    value={form.phone}
                    onChange={set("phone")}
                    error={errors.phone}
                    hint={!errors.phone ? "We will send a one-time password" : undefined}
                    autoComplete="tel"
                    required
                  />
                )}

                <Checkbox
                  label="Keep me signed in on this device"
                  checked={form.remember}
                  onChange={set("remember")}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={loading}
                  iconRight={ArrowRight}
                >
                  {mode === "email" ? "Continue with email" : "Send OTP"}
                </Button>
              </form>

              <div className="mt-6 flex items-start gap-2.5 rounded-field border border-line bg-cream px-4 py-3.5">
                <Info className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden="true" />
                <p className="text-[12.5px] leading-relaxed text-muted">
                  This is a frontend demonstration. No password is collected, no
                  credentials are transmitted and no account is created — any
                  valid-looking value signs you into the demo.
                </p>
              </div>

              <p className="mt-6 text-center text-[13px] text-muted">
                New to DriveOn?{" "}
                <Link href="/booking" className="font-semibold text-ink underline">
                  Make your first booking
                </Link>
              </p>
            </div>
          </motion.div>

          {/* Side panel -------------------------------------------- */}
          <div className="lg:col-span-5">
            <div className="space-y-4">
              <div className="rounded-card border border-line bg-ink p-6">
                <span className="grid size-11 place-items-center rounded-full bg-white/10">
                  <ShieldCheck className="size-5 text-accent" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-[17px] font-bold text-white">
                  Your account, your data
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/60">
                  In the production build, sign-in would use a one-time password
                  and your licence would be verified once, at your first pickup.
                  Nothing is stored here beyond this browser.
                </p>
              </div>

              <div className="rounded-card border border-line bg-surface p-6">
                <span className="grid size-11 place-items-center rounded-full bg-accent-soft">
                  <LayoutDashboard className="size-5 text-ink" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-[16px] font-bold text-ink">
                  Looking for the admin dashboard?
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Fleet, bookings, customers, rentals, reviews and analytics are
                  all in the operator console.
                </p>
                <Button
                  href="/admin"
                  variant="outline"
                  size="sm"
                  className="mt-5"
                  iconRight={ArrowRight}
                >
                  Open dashboard
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
