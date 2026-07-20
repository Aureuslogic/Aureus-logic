export type Verdict = "right" | "partial" | "wrong" | "fatal";

export interface RouteOption {
  v: Verdict;
  /** The route text presented to the player as a choice. */
  t: string;
  /** The explanation revealed once this route is chosen. */
  w: string;
}

export interface Scenario {
  /** Scenario title. */
  t: string;
  /** The situation description. */
  s: string;
  /** The question posed to the player. */
  q: string;
  hint: string;
  o: RouteOption[];
}

export interface Level {
  tag: string;
  name: string;
  sub: string;
  intro: string;
  bridge: string;
  scenarios: Scenario[];
}

export interface VerdictEffect {
  pts: number;
  cap: number;
  dis: number;
  badge: string;
}
