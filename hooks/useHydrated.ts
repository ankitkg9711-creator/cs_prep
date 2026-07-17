"use client";

import { useEffect, useState } from "react";

// Returns true only after client hydration completes.
// Use to guard render output that depends on localStorage / window,
// avoiding SSR/CSR mismatches.
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
