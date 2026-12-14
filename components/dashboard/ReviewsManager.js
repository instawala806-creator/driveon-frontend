"use client";

import { useMemo, useState } from "react";
import {
  Star,
  Eye,
  EyeOff,
  Check,
  ThumbsUp,
  MessageSquareQuote,
  RotateCcw,
  Trash2,
} from "lucide-react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import Tabs from "@/components/ui/Tabs";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import StarRating from "@/components/ui/StarRating";
import SearchInput from "@/components/ui/SearchInput";
import EmptyState from "@/components/ui/EmptyState";
import ProgressBar from "@/components/ui/ProgressBar";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { useCollection, STORAGE_KEYS } from "@/lib/useCollection";
import { reviews as seedReviews } from "@/data/reviews";
import { average, formatDate } from "@/lib/utils";

const TABS = [
  { id: "all", label: "All" },
  { id: "Pending", label: "Pending" },
  { id: "Published", label: "Published" },
  { id: "Hidden", label: "Hidden" },
];

export default function ReviewsManager() {
  const { toast } = useToast();
  const { items: reviews, setItems: setReviews, reset } = useCollection(
    STORAGE_KEYS.reviews,
    seedReviews
  );
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const counts = useMemo(() => {
    const map = { all: reviews.length };
    TABS.slice(1).forEach(({ id }) => {
      map[id] = reviews.filter((r) => r.status === id).length;
    });
    return map;
  }, [reviews]);

  const ratingAverage = useMemo(
    () => average(reviews.map((r) => r.rating)),
    [reviews]
  );

  const distribution = useMemo(() => {
    const total = reviews.length || 1;
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((r) => r.rating === stars).length;
      return { stars, count, percent: Math.round((count / total) * 100) };
    });
  }, [reviews]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return reviews.filter((review) => {
      if (tab !== "all" && review.status !== tab) return false;
      if (!needle) return true;
      return `${review.customerName} ${review.carName} ${review.title} ${review.body}`
        .toLowerCase()
        .includes(needle);
    });
  }, [reviews, tab, query]);

  const setStatus = (review, status) => {
    setReviews(
      reviews.map((r) => (r.id === review.id ? { ...r, status } : r))
    );
    toast({
      title:
        status === "Published"
          ? "Review published"
          : status === "Hidden"
            ? "Review hidden"
            : "Review moved to pending",
      description: `${review.customerName} · ${review.carName}`,
      variant: status === "Hidden" ? "info" : "success",
    });
  };

  const removeReview = () => {
    if (!deleting) return;
    setReviews(reviews.filter((r) => r.id !== deleting.id));
    toast({
      title: "Review deleted",
      description: `${deleting.customerName}'s review is gone.`,
      variant: "info",
    });
    setDeleting(null);
  };

  return (
    <div>
      <PageHeader
        title="Review moderation"
        description="Approve what appears on the public listings. Critical reviews are published too — only abuse or spam gets hidden."
        actions={
          <Button variant="outline" size="md" icon={RotateCcw} onClick={reset}>
            Reset demo
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={MessageSquareQuote}
          label="Total reviews"
          value={counts.all}
          tone="ink"
        />
        <StatCard
          icon={Star}
          label="Average rating"
          value={ratingAverage.toFixed(1)}
          tone="accent"
        />
        <StatCard
          icon={Check}
          label="Published"
          value={counts.Published}
          tone="soft"
        />
        <StatCard
          icon={EyeOff}
          label="Awaiting moderation"
          value={counts.Pending}
          tone="cream"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        {/* Distribution ------------------------------------------ */}
        <section className="rounded-card border border-line bg-surface p-5 xl:col-span-4">
          <h2 className="text-[16px] font-bold text-ink">Rating distribution</h2>
          <div className="mt-5 flex items-end gap-4">
            <p className="text-[46px] leading-none font-extrabold text-ink">
              {ratingAverage.toFixed(1)}
            </p>
            <div className="pb-1.5">
              <StarRating value={ratingAverage} size="md" />
              <p className="mt-1.5 text-[12px] text-muted">
                from {counts.all} reviews
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {distribution.map(({ stars, count, percent }) => (
              <li key={stars} className="flex items-center gap-3">
                <span className="flex w-10 shrink-0 items-center gap-1 text-[12.5px] font-semibold text-muted">
                  {stars}
                  <Star className="size-3 fill-accent text-accent" aria-hidden="true" />
                </span>
                <ProgressBar value={percent} tone="accent" className="h-2 flex-1" />
                <span className="w-7 shrink-0 text-right text-[12.5px] font-bold text-ink">
                  {count}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* List --------------------------------------------------- */}
        <div className="xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs
              tabs={TABS.map((t) => ({ ...t, count: counts[t.id] }))}
              value={tab}
              onChange={setTab}
              layoutId="reviews-tab"
            />
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search reviews…"
              className="sm:w-60"
              aria-label="Search reviews"
            />
          </div>

          {visible.length === 0 ? (
            <EmptyState
              className="mt-5"
              compact
              icon={MessageSquareQuote}
              title="No reviews in this view"
              description="Switch tabs or clear the search to see other reviews."
            />
          ) : (
            <ul className="mt-5 space-y-4">
              {visible.map((review) => (
                <li
                  key={review.id}
                  className="rounded-card border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar name={review.customerName} size="md" />
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-ink">
                          {review.customerName}
                        </p>
                        <p className="mt-0.5 truncate text-[11.5px] text-muted">
                          {review.carName} · {formatDate(review.date)} ·{" "}
                          {review.tripType}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <StarRating value={review.rating} size="sm" showValue />
                      <Badge status={review.status} dot>
                        {review.status}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="mt-4 text-[15px] font-bold text-ink">
                    {review.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
                    {review.body}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <span className="flex items-center gap-1.5 text-[12px] text-muted">
                      <ThumbsUp className="size-3.5" aria-hidden="true" />
                      {review.helpful} found this helpful
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="ghost"
                        size="xs"
                        icon={Eye}
                        onClick={() => setSelected(review)}
                      >
                        Read
                      </Button>
                      {review.status !== "Published" ? (
                        <Button
                          variant="success"
                          size="xs"
                          icon={Check}
                          onClick={() => setStatus(review, "Published")}
                        >
                          Approve
                        </Button>
                      ) : null}
                      {review.status !== "Hidden" ? (
                        <Button
                          variant="outline"
                          size="xs"
                          icon={EyeOff}
                          onClick={() => setStatus(review, "Hidden")}
                        >
                          Hide
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="xs"
                          icon={Eye}
                          onClick={() => setStatus(review, "Published")}
                        >
                          Unhide
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="xs"
                        icon={Trash2}
                        className="text-danger hover:bg-danger-soft"
                        onClick={() => setDeleting(review)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Read modal -------------------------------------------------- */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        size="md"
        title={selected?.title}
        description={
          selected
            ? `${selected.customerName} · ${selected.carName} · ${formatDate(selected.date)}`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            {selected?.status !== "Published" ? (
              <Button
                variant="success"
                icon={Check}
                onClick={() => {
                  setStatus(selected, "Published");
                  setSelected(null);
                }}
              >
                Approve &amp; publish
              </Button>
            ) : (
              <Button
                variant="outline"
                icon={EyeOff}
                onClick={() => {
                  setStatus(selected, "Hidden");
                  setSelected(null);
                }}
              >
                Hide review
              </Button>
            )}
          </>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 rounded-card border border-line bg-cream/60 p-4">
              <Avatar name={selected.customerName} size="lg" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-ink">
                  {selected.customerName}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">
                  {selected.customerId} · {selected.tripType} trip
                </p>
              </div>
              <StarRating
                value={selected.rating}
                size="md"
                showValue
                className="ml-auto"
              />
            </div>
            <p className="text-[14.5px] leading-relaxed text-ink">{selected.body}</p>
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4 text-[12.5px] text-muted">
              <Badge status={selected.status} dot>
                {selected.status}
              </Badge>
              <span className="flex items-center gap-1.5">
                <ThumbsUp className="size-3.5" aria-hidden="true" />
                {selected.helpful} helpful votes
              </span>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={removeReview}
        title="Delete this review?"
        description={
          deleting
            ? `${deleting.customerName}'s review of the ${deleting.carName} will be permanently removed from this demo. Hiding it is usually the better option.`
            : undefined
        }
        confirmLabel="Delete review"
      />
    </div>
  );
}
