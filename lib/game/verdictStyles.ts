import type { Verdict } from "./types";

export const VERDICT_STYLES: Record<
  Verdict,
  { border: string; bg: string; text: string; badgeBg: string }
> = {
  right: { border: "border-success", bg: "bg-success/10", text: "text-success", badgeBg: "bg-success/15" },
  partial: { border: "border-warn", bg: "bg-warn/10", text: "text-warn", badgeBg: "bg-warn/15" },
  wrong: { border: "border-danger", bg: "bg-danger/10", text: "text-danger", badgeBg: "bg-danger/15" },
  fatal: {
    border: "border-danger-deep",
    bg: "bg-danger-deep/20",
    text: "text-[#ff9d9d]",
    badgeBg: "bg-danger-deep/35",
  },
};
