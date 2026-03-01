"use client";

import { useState, useEffect } from "react";

/** True after first paint in the browser. Use to avoid rendering Recharts/measure-dependent UI during SSG. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
