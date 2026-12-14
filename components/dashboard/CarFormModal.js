"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, X, Check, Info } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import CarImage from "@/components/ui/CarImage";
import { Input, Select, Textarea, Checkbox } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import {
  CATEGORIES,
  FUEL_TYPES,
  TRANSMISSIONS,
  SEAT_OPTIONS,
  AVAILABILITY,
  CAR_FEATURES,
  LOCATIONS,
} from "@/lib/constants";
import { cn, slugify } from "@/lib/utils";

const BLANK = {
  brand: "",
  model: "",
  year: 2026,
  registration: "",
  category: "SUV",
  pricePerDay: "",
  securityDeposit: "",
  fuel: "Petrol",
  transmission: "Automatic",
  seats: 5,
  doors: 4,
  luggage: 2,
  mileage: "",
  engine: "",
  location: LOCATIONS[0],
  tagline: "",
  description: "",
  features: ["Air Conditioning"],
  images: [],
  availability: "Available",
  ac: true,
};

const MAX_IMAGES = 5;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export default function CarFormModal({ open, onClose, onSave, car }) {
  const { toast } = useToast();
  const fileRef = useRef(null);
  const [form, setForm] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const editing = Boolean(car);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(car ? { ...BLANK, ...car } : BLANK);
  }, [open, car]);

  const set = (key) => (event) => {
    const value = event?.target
      ? event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value
      : event;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleFeature = (feature) =>
    setForm((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));

  /* Local-only image previews — read as data URLs, never uploaded. */
  const onFiles = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const room = MAX_IMAGES - form.images.length;
    if (room <= 0) {
      toast({
        title: `Maximum ${MAX_IMAGES} photos`,
        description: "Remove a photo before adding another.",
        variant: "warning",
      });
      event.target.value = "";
      return;
    }

    const accepted = files.slice(0, room).filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast({
          title: `${file.name} is not an image`,
          variant: "error",
        });
        return false;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        toast({
          title: `${file.name} is larger than 2 MB`,
          description: "Pick a smaller file for this browser-only demo.",
          variant: "warning",
        });
        return false;
      }
      return true;
    });

    accepted.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) =>
          prev.images.length >= MAX_IMAGES
            ? prev
            : { ...prev, images: [...prev.images, reader.result] }
        );
      };
      reader.readAsDataURL(file);
    });

    event.target.value = "";
  };

  const removeImage = (index) =>
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));

  const validate = () => {
    const next = {};
    if (!form.brand.trim()) next.brand = "Brand is required";
    if (!form.model.trim()) next.model = "Model is required";
    if (!form.registration.trim())
      next.registration = "Registration number is required";
    if (!form.pricePerDay || Number(form.pricePerDay) <= 0)
      next.pricePerDay = "Enter a daily rate above zero";
    if (!form.securityDeposit || Number(form.securityDeposit) < 0)
      next.securityDeposit = "Enter a deposit amount";
    const year = Number(form.year);
    if (!year || year < 2000 || year > 2030)
      next.year = "Enter a year between 2000 and 2030";
    if (!form.tagline.trim()) next.tagline = "A short tagline helps the listing";
    if (!form.description.trim() || form.description.trim().length < 30)
      next.description = "Write at least a couple of sentences";
    if (!form.features.length) next.features = "Pick at least one feature";
    setErrors(next);
    return next;
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validate();
    if (Object.keys(found).length) {
      toast({
        title: "Check the highlighted fields",
        description: `${Object.keys(found).length} field(s) need attention.`,
        variant: "error",
      });
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      const name = `${form.brand.trim()} ${form.model.trim()}`;
      const record = {
        ...form,
        id: car?.id || slugify(name) || slugify(form.registration),
        name,
        year: Number(form.year),
        seats: Number(form.seats),
        doors: Number(form.doors),
        luggage: Number(form.luggage),
        pricePerDay: Number(form.pricePerDay),
        securityDeposit: Number(form.securityDeposit),
        weeklyPrice: Math.round(Number(form.pricePerDay) * 7 * 0.92),
        rating: car?.rating ?? 4.5,
        reviewCount: car?.reviewCount ?? 0,
        trips: car?.trips ?? 0,
        mileage: form.mileage.trim() || "—",
        engine: form.engine.trim() || "—",
        topSpeed: car?.topSpeed ?? "—",
      };
      onSave(record, editing);
      setSaving(false);
      onClose();
    }, 500);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="xl"
      title={editing ? `Edit ${car?.name}` : "Add a new vehicle"}
      description={
        editing
          ? "Changes are saved to this browser for the demo."
          : "Add a car to the DriveOn fleet. Stored locally in this demo."
      }
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            icon={Check}
            loading={saving}
            onClick={submit}
            type="button"
          >
            {editing ? "Save changes" : "Add vehicle"}
          </Button>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-6">
        {/* Identity -------------------------------------------------- */}
        <section>
          <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            Vehicle identity
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              label="Brand"
              placeholder="e.g. Hyundai"
              value={form.brand}
              onChange={set("brand")}
              error={errors.brand}
              required
            />
            <Input
              label="Model"
              placeholder="e.g. Creta SX(O)"
              value={form.model}
              onChange={set("model")}
              error={errors.model}
              required
            />
            <Input
              type="number"
              label="Year"
              value={form.year}
              onChange={set("year")}
              error={errors.year}
              min={2000}
              max={2030}
              required
            />
            <Input
              label="Registration number"
              placeholder="MH 02 DO 0000"
              value={form.registration}
              onChange={set("registration")}
              error={errors.registration}
              required
            />
            <Select
              label="Category"
              value={form.category}
              onChange={set("category")}
              options={CATEGORIES}
            />
            <Select
              label="Availability"
              value={form.availability}
              onChange={set("availability")}
              options={AVAILABILITY}
            />
          </div>
        </section>

        {/* Pricing ---------------------------------------------------- */}
        <section>
          <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            Pricing
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              type="number"
              label="Price per day (₹)"
              placeholder="3499"
              prefix="₹"
              value={form.pricePerDay}
              onChange={set("pricePerDay")}
              error={errors.pricePerDay}
              min={0}
              required
            />
            <Input
              type="number"
              label="Security deposit (₹)"
              placeholder="6000"
              prefix="₹"
              value={form.securityDeposit}
              onChange={set("securityDeposit")}
              error={errors.securityDeposit}
              min={0}
              required
            />
            <Select
              label="Home location"
              value={form.location}
              onChange={set("location")}
              options={LOCATIONS}
            />
          </div>
        </section>

        {/* Specs -------------------------------------------------------- */}
        <section>
          <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            Specifications
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Select
              label="Fuel type"
              value={form.fuel}
              onChange={set("fuel")}
              options={FUEL_TYPES}
            />
            <Select
              label="Transmission"
              value={form.transmission}
              onChange={set("transmission")}
              options={TRANSMISSIONS}
            />
            <Select
              label="Seating capacity"
              value={form.seats}
              onChange={set("seats")}
              options={SEAT_OPTIONS.map((n) => ({ value: n, label: `${n} seats` }))}
            />
            <Input
              type="number"
              label="Doors"
              value={form.doors}
              onChange={set("doors")}
              min={2}
              max={5}
            />
            <Input
              type="number"
              label="Luggage (bags)"
              value={form.luggage}
              onChange={set("luggage")}
              min={0}
              max={8}
            />
            <Input
              label="Mileage / range"
              placeholder="17 kmpl"
              value={form.mileage}
              onChange={set("mileage")}
            />
            <Input
              label="Engine"
              placeholder="1.5L MPi"
              value={form.engine}
              onChange={set("engine")}
              wrapperClassName="lg:col-span-2"
            />
            <div className="flex items-end pb-2.5">
              <Checkbox
                label="Air conditioning"
                checked={form.ac}
                onChange={set("ac")}
              />
            </div>
          </div>
        </section>

        {/* Copy ---------------------------------------------------------- */}
        <section>
          <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            Listing copy
          </h3>
          <div className="space-y-4">
            <Input
              label="Tagline"
              placeholder="India's favourite mid-size SUV"
              value={form.tagline}
              onChange={set("tagline")}
              error={errors.tagline}
              required
            />
            <Textarea
              label="Description"
              placeholder="Describe how the car drives, who it suits and what stands out."
              value={form.description}
              onChange={set("description")}
              error={errors.description}
              rows={4}
              required
            />
          </div>
        </section>

        {/* Features -------------------------------------------------------- */}
        <section>
          <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            Features
          </h3>
          <div className="flex flex-wrap gap-2">
            {CAR_FEATURES.map((feature) => {
              const active = form.features.includes(feature);
              return (
                <button
                  key={feature}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleFeature(feature)}
                  className={cn(
                    "rounded-pill border px-3 py-1.5 text-[12.5px] font-semibold transition",
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line text-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {feature}
                </button>
              );
            })}
          </div>
          {errors.features ? (
            <p className="mt-2 text-[12px] font-medium text-danger">
              {errors.features}
            </p>
          ) : null}
        </section>

        {/* Images ------------------------------------------------------------ */}
        <section>
          <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            Photos
          </h3>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {form.images.map((image, index) => (
              <div key={`${index}-${String(image).slice(-12)}`} className="group relative">
                <CarImage
                  src={image}
                  alt={`Vehicle photo ${index + 1}`}
                  width={400}
                  height={300}
                  rounded="rounded-field"
                  className="aspect-4/3 w-full"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  aria-label={`Remove photo ${index + 1}`}
                  className="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-full border border-line bg-surface/95 text-ink opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <X className="size-3.5" />
                </button>
                {index === 0 ? (
                  <span className="absolute bottom-1.5 left-1.5 rounded-pill bg-ink/85 px-2 py-0.5 text-[10px] font-bold text-accent">
                    Cover
                  </span>
                ) : null}
              </div>
            ))}

            {form.images.length < MAX_IMAGES ? (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex aspect-4/3 w-full flex-col items-center justify-center gap-2 rounded-field border-2 border-dashed border-line-strong bg-cream text-muted transition hover:border-ink hover:text-ink"
              >
                <ImagePlus className="size-5" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold">Add photo</span>
              </button>
            ) : null}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={onFiles}
            className="sr-only"
            aria-label="Upload vehicle photos"
          />

          <p className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-muted">
            <Info className="mt-0.5 size-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
            Up to {MAX_IMAGES} photos, 2 MB each. Previews are generated in your
            browser — nothing is uploaded anywhere in this demo.
          </p>
        </section>
      </form>
    </Modal>
  );
}
