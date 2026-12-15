"use client";

import type { ReactNode } from "react";
import { useMenuQuery } from "@/lib/menu-search-store";

/** Shows its children only while no search is typed (the list answers a search). */
export function WhileBrowsing({ children }: { children: ReactNode }) {
  const query = useMenuQuery();
  return <div hidden={query.trim().length > 0}>{children}</div>;
}
