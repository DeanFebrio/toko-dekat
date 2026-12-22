import Link from "next/link";
import { Icon } from "@/components/shared/icon";

export function Breadcrumb({
  links,
  current,
}: {
  links: { href: string; label: string }[];
  current: string;
}) {
  return (
    <nav aria-label="Lokasi halaman">
      <ol className="flex flex-wrap items-center gap-x-1 text-sm text-muted-foreground">
        {links.map(({ href, label }) => (
          <li key={href} className="flex items-center gap-1">
            <Link
              href={href}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
            >
              {label}
            </Link>
            <Icon name="chevron_right" className="text-[18px]!" />
          </li>
        ))}
        <li aria-current="page" className="font-semibold text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}
