"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  IndianRupee,
  Percent,
  CalendarClock,
  Bell,
  Save,
  RotateCcw,
  Database,
  TriangleAlert,
} from "lucide-react";
import PageHeader from "./PageHeader";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Input, Select, Textarea, Switch } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { STORAGE_KEYS, readStore, writeStore, resetDemoData } from "@/lib/storage";
import { COMPANY } from "@/lib/constants";
import { isEmail, isPhone } from "@/lib/utils";

const DEFAULTS = {
  companyName: COMPANY.name,
  tagline: COMPANY.tagline,
  email: COMPANY.email,
  support: COMPANY.support,
  phone: COMPANY.phone,
  whatsapp: COMPANY.whatsapp,
  address: COMPANY.address,
  gst: COMPANY.gst,
  currency: "INR",
  locale: "en-IN",
  taxRate: 18,
  kmPerDay: 250,
  extraKmRate: 12,
  lateFeePercent: 10,
  minRentalDays: 1,
  maxRentalDays: 60,
  advanceBookingDays: 90,
  cancellationWindow: 24,
  autoConfirm: false,
  requireLicence: true,
  allowOneWay: true,
  allowDoorstep: true,
  notifyNewBooking: true,
  notifyCancellation: true,
  notifyOverdue: true,
  notifyReview: false,
  notifyWeeklyDigest: true,
};

function Section({ icon: Icon, title, description, children, footer }) {
  return (
    <section className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="flex items-start gap-3.5 border-b border-line px-5 py-4 sm:px-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-accent-soft">
          <Icon className="size-5 text-ink" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-[16px] font-bold text-ink">{title}</h2>
          <p className="mt-1 text-[12.5px] leading-snug text-muted">{description}</p>
        </div>
      </div>
      <div className="px-5 py-5 sm:px-6">{children}</div>
      {footer ? (
        <div className="border-t border-line bg-cream/60 px-5 py-3.5 sm:px-6">
          {footer}
        </div>
      ) : null}
    </section>
  );
}

export default function SettingsPanel() {
  const { toast } = useToast();
  const [form, setForm] = useState(DEFAULTS);
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    const stored = readStore(STORAGE_KEYS.settings, null);
    if (stored) setForm({ ...DEFAULTS, ...stored });
  }, []);

  const set = (key) => (event) => {
    const value = event?.target
      ? event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value
      : event;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setDirty(true);
  };

  const validate = () => {
    const next = {};
    if (!form.companyName.trim()) next.companyName = "Company name is required";
    if (!isEmail(form.email)) next.email = "Enter a valid email address";
    if (!isEmail(form.support)) next.support = "Enter a valid email address";
    if (!isPhone(form.phone)) next.phone = "Enter a valid Indian mobile number";
    if (!isPhone(form.whatsapp)) next.whatsapp = "Enter a valid Indian mobile number";
    if (!form.address.trim()) next.address = "Business address is required";
    if (Number(form.taxRate) < 0 || Number(form.taxRate) > 40)
      next.taxRate = "Tax rate must be between 0 and 40";
    if (Number(form.kmPerDay) < 50) next.kmPerDay = "At least 50 km per day";
    if (Number(form.extraKmRate) <= 0) next.extraKmRate = "Must be above zero";
    if (Number(form.minRentalDays) < 1) next.minRentalDays = "Minimum is 1 day";
    if (Number(form.maxRentalDays) <= Number(form.minRentalDays))
      next.maxRentalDays = "Must be longer than the minimum";
    setErrors(next);
    return next;
  };

  const save = (event) => {
    event?.preventDefault();
    const found = validate();
    if (Object.keys(found).length) {
      toast({
        title: "Some settings need attention",
        description: `${Object.keys(found).length} field(s) are invalid.`,
        variant: "error",
      });
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      writeStore(STORAGE_KEYS.settings, form);
      setSaving(false);
      setDirty(false);
      toast({
        title: "Settings saved",
        description: "Stored in this browser for the demo.",
      });
    }, 550);
  };

  const revert = () => {
    setForm(DEFAULTS);
    setErrors({});
    setDirty(true);
    toast({ title: "Settings restored to defaults", variant: "info" });
  };

  const wipeDemo = () => {
    resetDemoData();
    setForm(DEFAULTS);
    setDirty(false);
    setResetOpen(false);
    toast({
      title: "Demo data cleared",
      description: "Cars, bookings, reviews and settings are back to the seed data.",
      variant: "info",
    });
  };

  return (
    <form onSubmit={save}>
      <PageHeader
        title="Settings"
        description="Company details, currency, rental pricing rules, booking configuration and notification preferences."
        actions={
          <>
            {dirty ? (
              <Badge variant="accent" dot>
                Unsaved changes
              </Badge>
            ) : null}
            <Button variant="outline" size="md" icon={RotateCcw} onClick={revert} type="button">
              Restore defaults
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={Save}
              loading={saving}
              type="submit"
            >
              Save settings
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Company ------------------------------------------------ */}
        <Section
          icon={Building2}
          title="Company information"
          description="Shown in the website footer, on invoices and in automated messages."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Company name"
              value={form.companyName}
              onChange={set("companyName")}
              error={errors.companyName}
              required
            />
            <Input label="GSTIN" value={form.gst} onChange={set("gst")} />
            <div className="sm:col-span-2">
              <Input
                label="Tagline"
                value={form.tagline}
                onChange={set("tagline")}
              />
            </div>
            <div className="sm:col-span-2">
              <Textarea
                label="Business address"
                value={form.address}
                onChange={set("address")}
                error={errors.address}
                rows={2}
                required
              />
            </div>
          </div>
        </Section>

        {/* Contact ------------------------------------------------- */}
        <Section
          icon={Phone}
          title="Contact details"
          description="How customers reach you from the website and WhatsApp CTA."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="email"
              label="General email"
              icon={Mail}
              value={form.email}
              onChange={set("email")}
              error={errors.email}
              required
            />
            <Input
              type="email"
              label="Support email"
              icon={Mail}
              value={form.support}
              onChange={set("support")}
              error={errors.support}
              required
            />
            <Input
              type="tel"
              label="Phone number"
              icon={Phone}
              value={form.phone}
              onChange={set("phone")}
              error={errors.phone}
              required
            />
            <Input
              type="tel"
              label="WhatsApp number"
              icon={MapPin}
              value={form.whatsapp}
              onChange={set("whatsapp")}
              error={errors.whatsapp}
              required
            />
          </div>
        </Section>

        {/* Currency ------------------------------------------------- */}
        <Section
          icon={IndianRupee}
          title="Currency & tax"
          description="Applied to every quote, breakdown and invoice on the site."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Currency"
              value={form.currency}
              onChange={set("currency")}
              options={[
                { value: "INR", label: "₹ Indian Rupee (INR)" },
                { value: "USD", label: "$ US Dollar (USD)" },
                { value: "AED", label: "د.إ UAE Dirham (AED)" },
              ]}
            />
            <Select
              label="Number format"
              value={form.locale}
              onChange={set("locale")}
              options={[
                { value: "en-IN", label: "Indian (1,20,000)" },
                { value: "en-US", label: "International (120,000)" },
              ]}
            />
            <Input
              type="number"
              label="GST / tax rate (%)"
              icon={Percent}
              value={form.taxRate}
              onChange={set("taxRate")}
              error={errors.taxRate}
              min={0}
              max={40}
            />
            <Input
              type="number"
              label="Late return fee (% of daily rate / hour)"
              icon={Percent}
              value={form.lateFeePercent}
              onChange={set("lateFeePercent")}
              min={0}
              max={100}
            />
          </div>
        </Section>

        {/* Pricing --------------------------------------------------- */}
        <Section
          icon={CalendarClock}
          title="Rental pricing rules"
          description="Kilometre allowances and the limits applied to every booking."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="number"
              label="Included km per day"
              value={form.kmPerDay}
              onChange={set("kmPerDay")}
              error={errors.kmPerDay}
              min={50}
            />
            <Input
              type="number"
              label="Extra km rate (₹)"
              prefix="₹"
              value={form.extraKmRate}
              onChange={set("extraKmRate")}
              error={errors.extraKmRate}
              min={1}
            />
            <Input
              type="number"
              label="Minimum rental (days)"
              value={form.minRentalDays}
              onChange={set("minRentalDays")}
              error={errors.minRentalDays}
              min={1}
            />
            <Input
              type="number"
              label="Maximum rental (days)"
              value={form.maxRentalDays}
              onChange={set("maxRentalDays")}
              error={errors.maxRentalDays}
              min={2}
            />
          </div>
        </Section>

        {/* Booking config --------------------------------------------- */}
        <Section
          icon={CalendarClock}
          title="Booking configuration"
          description="How far ahead customers can book and what happens on submission."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="number"
              label="Advance booking window (days)"
              value={form.advanceBookingDays}
              onChange={set("advanceBookingDays")}
              min={1}
            />
            <Input
              type="number"
              label="Free cancellation window (hours)"
              value={form.cancellationWindow}
              onChange={set("cancellationWindow")}
              min={0}
            />
          </div>
          <div className="mt-5 space-y-4 border-t border-line pt-5">
            <Switch
              label="Auto-confirm new bookings"
              description="Skip manual approval and confirm requests instantly."
              checked={form.autoConfirm}
              onChange={(value) => {
                setForm((prev) => ({ ...prev, autoConfirm: value }));
                setDirty(true);
              }}
            />
            <Switch
              label="Require licence verification"
              description="Block pickup until a valid driving licence has been checked."
              checked={form.requireLicence}
              onChange={(value) => {
                setForm((prev) => ({ ...prev, requireLicence: value }));
                setDirty(true);
              }}
            />
            <Switch
              label="Allow one-way rentals"
              description="Let customers drop the car at a different hub for a relocation fee."
              checked={form.allowOneWay}
              onChange={(value) => {
                setForm((prev) => ({ ...prev, allowOneWay: value }));
                setDirty(true);
              }}
            />
            <Switch
              label="Offer doorstep delivery"
              description="Show the delivery add-on during checkout."
              checked={form.allowDoorstep}
              onChange={(value) => {
                setForm((prev) => ({ ...prev, allowDoorstep: value }));
                setDirty(true);
              }}
            />
          </div>
        </Section>

        {/* Notifications ----------------------------------------------- */}
        <Section
          icon={Bell}
          title="Notification preferences"
          description="Which events send an alert to the operator team."
        >
          <div className="space-y-4">
            {[
              {
                key: "notifyNewBooking",
                label: "New booking requests",
                description: "Alert the team the moment a request arrives.",
              },
              {
                key: "notifyCancellation",
                label: "Cancellations",
                description: "Notify when a customer cancels a confirmed booking.",
              },
              {
                key: "notifyOverdue",
                label: "Overdue returns",
                description: "Raise an alert one hour past the return window.",
              },
              {
                key: "notifyReview",
                label: "New reviews",
                description: "Ping the team whenever a review needs moderation.",
              },
              {
                key: "notifyWeeklyDigest",
                label: "Weekly performance digest",
                description: "Every Monday: revenue, bookings and utilisation.",
              },
            ].map((item) => (
              <Switch
                key={item.key}
                label={item.label}
                description={item.description}
                checked={form[item.key]}
                onChange={(value) => {
                  setForm((prev) => ({ ...prev, [item.key]: value }));
                  setDirty(true);
                }}
              />
            ))}
          </div>
        </Section>
      </div>

      {/* Demo data --------------------------------------------------------- */}
      <section className="mt-6 overflow-hidden rounded-card border border-danger/25 bg-danger-soft/50">
        <div className="flex flex-wrap items-center gap-4 px-5 py-5 sm:px-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-danger/10">
            <Database className="size-5 text-danger" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-[16px] font-bold text-ink">Demo data</h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              Everything you change in this console is written to your browser's
              localStorage. Clearing it restores the original twelve cars,
              twenty-eight bookings and twelve reviews.
            </p>
          </div>
          <Button
            variant="danger"
            size="md"
            icon={TriangleAlert}
            type="button"
            onClick={() => setResetOpen(true)}
          >
            Clear all demo data
          </Button>
        </div>
      </section>

      {/* Sticky save bar ---------------------------------------------------- */}
      {dirty ? (
        <div className="sticky bottom-4 z-10 mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-ink px-5 py-3.5 shadow-lift">
            <p className="text-[13px] font-semibold text-white">
              You have unsaved changes.
            </p>
            <div className="flex gap-2.5">
              <Button
                variant="ghost"
                size="sm"
                type="button"
                className="text-white hover:bg-white/10"
                onClick={revert}
              >
                Discard
              </Button>
              <Button variant="accent" size="sm" icon={Save} loading={saving} type="submit">
                Save settings
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={wipeDemo}
        title="Clear all demo data?"
        description="Cars, bookings, reviews, saved searches and settings stored in this browser will be removed and the original seed data restored. This cannot be undone."
        confirmLabel="Clear demo data"
      />
    </form>
  );
}
