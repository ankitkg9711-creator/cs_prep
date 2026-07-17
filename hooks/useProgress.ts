"use client";

import { useCallback, useEffect, useState } from "react";
import { readProgress } from "@/lib/progress";
import type { ProgressState } from "@/content/types";

const empty: ProgressState = {
  version: 1,
  lessons: {},
  quizzes: {},
  bookmarks: [],
};

export function useProgress() {
  const [state, setState] = useState<ProgressState>(empty);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(() => {
    setState(readProgress());
  }, []);

  useEffect(() => {
    setState(readProgress());
    setHydrated(true);
    const onChange = () => setState(readProgress());
    window.addEventListener("dsssb-cs:progress-change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("dsssb-cs:progress-change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return { state, hydrated, refresh };
}
