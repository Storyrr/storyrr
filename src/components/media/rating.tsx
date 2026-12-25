import { ExternalLink } from "#/components/external-link";
import { StarIcon } from "#/components/icons";
import type { MediaRating } from "#/lib/media";
import { METADATA_PROVIDER, type SearchableType } from "#/lib/media-types";
import { formatNumber } from "#/lib/format";
import { serviceNames } from "#/lib/service-errors";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

/**
 * "★ 4.3 (10,807 ratings on Hardcover)": the readers' average out of 5. With
 * `href` (the title's page on the provider's site), the count links there.
 */
export function Rating({
  rating,
  type,
  href,
}: {
  rating: MediaRating;
  type: SearchableType;
  href?: string;
}) {
  const value = new Intl.NumberFormat(getLocale(), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(rating.value);
  const count = m.media_rating_count({
    count: formatNumber(rating.count),
    source: serviceNames[METADATA_PROVIDER[type]](),
  });
  return (
    <p className="flex items-center gap-1.5 text-sm">
      <StarIcon className="size-4 fill-brand text-brand" aria-hidden />
      <span className="font-medium">{m.media_rating_value({ value })}</span>
      {href ? (
        <ExternalLink href={href} className="text-muted-foreground">
          {count}
        </ExternalLink>
      ) : (
        <span className="text-muted-foreground">{count}</span>
      )}
    </p>
  );
}
