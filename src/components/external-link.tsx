import { ExternalLinkIcon } from "#/components/icons";
import { cn } from "#/lib/utils";

/** A text link to another site, opened in a new tab. */
export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "flex w-fit items-center gap-1 text-sm text-primary hover:underline",
        className,
      )}
    >
      {children}
      <ExternalLinkIcon className="size-3.5" aria-hidden />
    </a>
  );
}
