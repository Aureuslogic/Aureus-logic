import type { Verdict } from "./types";

interface HistoryEntry {
  title: string;
  verdict: Verdict;
}

export interface DecisionProfile {
  headline: string;
  body: string;
}

export function buildDecisionProfile(history: HistoryEntry[]): DecisionProfile {
  const counts: Record<Verdict, number> = { right: 0, partial: 0, wrong: 0, fatal: 0 };
  history.forEach((h) => {
    counts[h.verdict] += 1;
  });

  if (counts.fatal >= 2) {
    return {
      headline: "Size Before Certainty",
      body: "More than one route this attempt was catastrophic rather than merely wrong. The pattern is rarely the market, it is timing size to conviction instead of to evidence. Fix the sizing question before anything else.",
    };
  }
  if (counts.right >= 4) {
    return {
      headline: "Governance Is Becoming Instinct",
      body: "Four or five routes this attempt were fully governed. You are no longer translating the framework in real time, you are starting to think in it. Keep the journal running so the standard does not quietly slip.",
    };
  }
  if (counts.partial >= 3) {
    return {
      headline: "Right Instinct, Missing Structure",
      body: "Your instincts are consistently pointed the right way, but the structure that would make them repeatable, the stop, the size, the sequencing, is the part still missing. That gap is exactly what the framework exists to close.",
    };
  }
  if (counts.wrong + counts.fatal >= 3) {
    return {
      headline: "Action Under Pressure",
      body: "Most routes this attempt leaned toward acting rather than governing. That reflex is one of the most expensive habits in retail trading, and it is entirely trainable. Slow the decision down before sizing it.",
    };
  }
  return {
    headline: "A Mixed, Honest Attempt",
    body: "No single pattern dominates yet, right, partial and wrong routes were all present. That is a normal stage of building a framework. Review the routes marked wrong or catastrophic below before your next attempt.",
  };
}
