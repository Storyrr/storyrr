import { useQuery } from "@tanstack/react-query";

import { FormError } from "#/components/form/form-error";
import { LoadError } from "#/components/load-error";
import { MediaCard } from "#/components/media/media-card";
import { MediaRow, MediaRowItem } from "#/components/media/media-row";
import { SeriesCard } from "#/components/media/series-card";
import { PosterGridSkeleton, PosterRowSkeleton } from "#/components/media/media-skeleton";
import { METADATA_PROVIDER, type SearchableType } from "#/lib/media-types";
import { mediaSearchQuery, seriesSearchQuery } from "#/lib/queries/media";
import { groupBySeries } from "#/lib/series";
import { serviceErrorMessage } from "#/lib/service-errors";
import { m } from "#/paraglide/messages.js";

export const sectionTitles: Record<SearchableType, () => string> = {
  audiobook: m.search_tab_audiobooks,
  ebook: m.search_tab_books,
};

/**
 * A type's search results, ready to show: a series' volumes make one series
 * entry, like Seerr shows a show once; eBooks add the series Hardcover's series
 * search finds (a translation numbered apart is its own series there, its
 * volumes rarely among the books found). Accepted languages come first.
 */
export function useSearchEntries(type: SearchableType, query: string) {
  const search = useQuery(mediaSearchQuery(type, query));
  // Best effort, added when it arrives: the titles don't wait for it.
  const seriesSearch = useQuery({ ...seriesSearchQuery(type, query), enabled: type === "ebook" });
  const found = search.data?.ok ? search.data : null;
  const extra = seriesSearch.data?.ok ? seriesSearch.data.results : [];
  const entries = found
    ? groupBySeries(found.results, extra).toSorted(
        (x, y) => acceptanceRank(entryAccepted(x)) - acceptanceRank(entryAccepted(y)),
      )
    : [];
  return { search, entries, acceptedLanguages: found?.acceptedLanguages ?? null };
}

/**
 * Search results for one type. `layout="grid"`: every result, as a grid of
 * cards. `layout="row"`: a preview, one scrolling row under its title with
 * `action` (a link to the full grid) next to it.
 */
export function SearchResults({
  type,
  query,
  layout,
  action,
}: {
  type: SearchableType;
  query: string;
  layout: "grid" | "row";
  action?: React.ReactNode;
}) {
  const { search, entries, acceptedLanguages } = useSearchEntries(type, query);
  const row = layout === "row";

  let message: React.ReactNode = null;
  if (search.isError) {
    message = (
      <LoadError
        error={search.error}
        onRetry={() => void search.refetch()}
        isRetrying={search.isFetching}
      />
    );
  } else if (search.data && !search.data.ok) {
    message = (
      <FormError message={serviceErrorMessage(METADATA_PROVIDER[type], search.data.error)} />
    );
  } else if (search.data && entries.length === 0) {
    message = <p className="text-muted-foreground">{m.search_no_results({ query })}</p>;
  }

  const cards = entries.map((entry) => {
    const card =
      entry.kind === "series" ? (
        <SeriesCard type={type} series={entry.series} acceptedLanguages={acceptedLanguages} />
      ) : (
        <MediaCard type={type} item={entry.item} acceptedLanguages={acceptedLanguages} />
      );
    const key = entry.kind === "series" ? `series-${entry.series.id}` : entry.item.externalId;
    return row ? <MediaRowItem key={key}>{card}</MediaRowItem> : <li key={key}>{card}</li>;
  });

  if (row) {
    return (
      // "See all" leads nowhere when there is nothing to see.
      <MediaRow title={sectionTitles[type]()} action={entries.length > 0 ? action : undefined}>
        {search.isPending ? <PosterRowSkeleton type={type} /> : null}
        {message ? <li className="w-full">{message}</li> : cards}
      </MediaRow>
    );
  }
  if (search.isPending)
    return (
      <PosterGridSkeleton
        type={type}
        className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      />
    );
  return (
    message ?? (
      <ul
        className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
        aria-busy={search.isFetching}
      >
        {cards}
      </ul>
    )
  );
}

const entryAccepted = (entry: ReturnType<typeof groupBySeries>[number]) =>
  entry.kind === "series" ? entry.series.accepted : entry.item.accepted;
/** Accepted first, then unknown, then refused (the server's order for titles). */
const acceptanceRank = (accepted: boolean | null) =>
  accepted === true ? 0 : accepted === null ? 1 : 2;
