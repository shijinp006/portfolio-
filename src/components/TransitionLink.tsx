"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { coverScreen, setScrollTarget } from "@/lib/transition";
import { getLenis } from "@/lib/lenis";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
  /** Big title shown on the wipe while the next page loads */
  label: string;
  /** CSS selector to land on in the next page, e.g. "#heists" */
  scrollTo?: string;
};

/**
 * A normal Next.js link (prefetch, open in new tab, etc. all still work),
 * but in-app navigation first plays the full-screen wipe, then changes page.
 */
export default function TransitionLink({ href, label, scrollTo, ...rest }: Props) {
  const router = useRouter();

  return (
    <Link
      href={href}
      {...rest}
      onNavigate={(e) => {
        e.preventDefault();
        getLenis()?.stop();
        setScrollTarget(scrollTo ?? null);
        coverScreen(label).then(() => router.push(href));
      }}
    />
  );
}
