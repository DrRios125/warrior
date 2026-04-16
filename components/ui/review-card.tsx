import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icons";
import type { Review } from "@/lib/types";

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="surface-card h-full p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-1 text-accent">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Icon key={index} name="star" className="size-4 fill-current stroke-0" />
          ))}
        </div>
        {review.isPlaceholder ? <Badge>Placeholder Review</Badge> : null}
      </div>
      <p className="mt-5 text-base leading-7 text-foreground/92">{`"${review.quote}"`}</p>
      <div className="mt-6 subtle-divider pt-5">
        <p className="text-base font-semibold text-foreground">{review.name}</p>
        <p className="mt-1 text-sm text-muted">
          {review.location} / {review.service}
        </p>
        <p className="mt-3 text-xs text-accent">{review.source}</p>
      </div>
    </article>
  );
}
