"use client";

import { Receipt, Tag } from "lucide-react";
import { durationLabel, formatINR } from "@/lib/utils";

function Row({ label, value, tone = "default", strong = false }) {
  const tones = {
    default: "text-muted",
    success: "text-success",
    ink: "text-ink",
  };
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className={`text-[13px] ${strong ? "font-bold text-ink" : tones[tone]}`}>
        {label}
      </dt>
      <dd
        className={`shrink-0 text-[13px] font-semibold ${
          tone === "success" ? "text-success" : "text-ink"
        } ${strong ? "text-[17px] font-extrabold" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}

export default function PriceBreakdown({ car, quote, extras, className }) {
  if (!car || !quote) return null;

  return (
    <div className={className}>
      <div className="flex items-center gap-2 border-b border-line px-5 py-4">
        <Receipt className="size-4 text-muted" aria-hidden="true" />
        <h3 className="text-[15px] font-bold text-ink">Price breakdown</h3>
      </div>

      <dl className="space-y-3 px-5 py-5">
        <Row
          label={`${formatINR(quote.perDay)} × ${durationLabel(quote.days)}`}
          value={formatINR(quote.base)}
        />
        {extras?.insurance ? (
          <Row label="Damage waiver (₹199/day)" value={formatINR(quote.insurance)} />
        ) : null}
        {extras?.driver ? (
          <Row label="Chauffeur service (₹899/day)" value={formatINR(quote.driver)} />
        ) : null}
        {extras?.delivery ? (
          <Row label="Doorstep delivery & pickup" value={formatINR(quote.delivery)} />
        ) : null}
        {quote.discount > 0 ? (
          <Row
            label={
              <span className="inline-flex items-center gap-1.5">
                <Tag className="size-3.5" aria-hidden="true" />
                {quote.discountLabel} ({Math.round(quote.discountRate * 100)}%)
              </span>
            }
            value={`−${formatINR(quote.discount)}`}
            tone="success"
          />
        ) : null}

        <div className="border-t border-line pt-3">
          <Row label="Subtotal" value={formatINR(quote.subtotal)} />
        </div>
        <Row label="GST (18%)" value={formatINR(quote.taxes)} />

        <div className="border-t border-line pt-3.5">
          <Row label="Total payable" value={formatINR(quote.total)} strong />
        </div>
      </dl>

      <div className="border-t border-line bg-cream px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-ink">
              Refundable security deposit
            </p>
            <p className="mt-1 text-[12px] leading-snug text-muted">
              Collected at pickup, returned within 7 working days
            </p>
          </div>
          <p className="shrink-0 text-[15px] font-bold text-ink">
            {formatINR(quote.deposit)}
          </p>
        </div>
      </div>
    </div>
  );
}
