"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export type NavItem = {
  href: string;
  label: string;
  icon: string;
  planned?: boolean;
};

export function SiteNav({
  items,
  admin = false,
}: {
  items: NavItem[];
  admin?: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={admin ? "Navigasi admin" : "Navigasi utama"}
      className={cn(
        "grid gap-1",
        admin ? "grid-cols-3 md:grid-cols-1" : "grid-cols-4 md:flex",
      )}
    >
      {items.map(({ href, label, icon, planned }) => {
        const active =
          pathname === href ||
          (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-12 flex-col items-center justify-center gap-1 rounded-control px-2 py-1 text-center text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:bg-border md:flex-row md:gap-2 md:px-3",
              admin && "md:justify-start md:gap-3 md:text-left md:text-sm",
              active &&
                "bg-accent font-bold text-map hover:bg-accent hover:text-map",
            )}
          >
            <Icon name={icon} />
            <span className="min-w-0">
              <span
                className={active ? "underline underline-offset-4" : undefined}
              >
                {label}
              </span>
              {planned && (
                <span
                  className={cn(
                    "block text-[11px] leading-4 font-medium",
                    admin && "text-muted-foreground",
                  )}
                >
                  Disiapkan
                </span>
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
