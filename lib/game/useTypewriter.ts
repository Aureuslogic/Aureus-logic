"use client";

import { useEffect, useState } from "react";

const CHAR_INTERVAL_MS = 16;

/**
 * Types out `text` one character at a time. Assumes `text` is stable for the
 * lifetime of the component instance — callers that swap messages should key
 * the consuming component on the message so a fresh instance mounts per line.
 */
export function useTypewriter(text: string) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(text.length === 0);

  useEffect(() => {
    if (!text) return;

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, CHAR_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [text]);

  return { displayed, done };
}
