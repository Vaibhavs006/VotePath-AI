"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems: Array<{ href: string; label: string }> = [
  { href: "/journey", label: "Journey" },
  { href: "/polling-day", label: "Polling Day" },
  { href: "/scenarios", label: "Scenarios" },
  { href: "/myths", label: "Myth vs Fact" },
];

export function PrimaryNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="-mr-2 flex max-w-full items-center gap-1 overflow-x-auto whitespace-nowrap pr-2 [-webkit-overflow-scrolling:touch]"
    >
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={
              "rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
              (isActive
                ? "bg-black/[0.06] text-foreground"
                : "text-foreground/60 hover:bg-black/[0.03] hover:text-foreground")
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
