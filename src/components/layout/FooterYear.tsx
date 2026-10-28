"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The prerendered shell can't read the clock, so the server snapshot is empty and the
// browser fills in the current year on hydration.
export function FooterYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span className="inline-block min-w-[4ch]">{year}</span>;
}
