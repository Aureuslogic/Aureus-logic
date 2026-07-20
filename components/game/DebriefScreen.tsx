import { LEVELS } from "@/lib/game/data";
import { formatCurrency } from "@/lib/game/format";
import { buildDecisionProfile } from "@/lib/game/insight";
import { VERDICT_STYLES } from "@/lib/game/verdictStyles";
import type { LevelResult } from "@/lib/game/useGameEngine";

interface DebriefScreenProps {
  result: LevelResult;
  onContinue: () => void;
  onRetry: () => void;
  onBackToLevels: () => void;
}

const VERDICT_LABEL: Record<string, string> = {
  right: "Right",
  partial: "Partial",
  wrong: "Wrong",
  fatal: "Fatal",
};

export default function DebriefScreen({
  result,
  onContinue,
  onRetry,
  onBackToLevels,
}: DebriefScreenProps) {
  const level = LEVELS[result.levelIndex];
  const isFinalLevel = result.levelIndex === LEVELS.length - 1;
  const profile = buildDecisionProfile(result.history);

  const continueLabel = !result.passed
    ? "Retry Level"
    : result.levelIndex === 0
      ? "Continue"
      : isFinalLevel
        ? "Claim Your Certificate"
        : `Continue to ${LEVELS[result.levelIndex + 1].tag}`;

  return (
    <div className="py-12">
      <div className="panel mx-auto max-w-2xl p-9 text-center">
        <span className="kicker">{level.tag}</span>
        <h2 className="mt-4 font-serif text-2xl font-bold text-ink">
          {result.passed ? "Level Complete" : "Level Not Yet Passed"}
        </h2>
        <div className="my-2.5 font-serif text-5xl text-gold">{result.score}</div>
        <div
          className={`text-[13px] font-bold uppercase tracking-[0.3em] ${
            result.passed ? "text-success" : "text-danger"
          }`}
        >
          {result.passed ? "Pass" : "Fail · 70 Required"}
        </div>

        <div className="mx-auto my-6 grid max-w-md gap-2 text-left">
          {result.history.map((entry, i) => (
            <div
              key={i}
              className="flex justify-between gap-2.5 border-b border-dashed border-line py-1.5 text-[13.5px] text-dim"
            >
              <span>{entry.title}</span>
              <b className={VERDICT_STYLES[entry.verdict].text}>
                {VERDICT_LABEL[entry.verdict]}
              </b>
            </div>
          ))}
        </div>

        <div className="mx-auto my-6 max-w-lg rounded-xl border border-line bg-panel-2 p-5 text-left">
          <h3 className="font-serif text-lg text-gold-light">{profile.headline}</h3>
          <p className="mt-1.5 text-sm text-dim">{profile.body}</p>
          <p className="mt-3 text-xs tabular-nums text-dim">
            Final Decision Capital {formatCurrency(result.capitalRemaining)} · Discipline{" "}
            {Math.round(result.disciplineRemaining)}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button className="btn" onClick={result.passed ? onContinue : onRetry}>
            {continueLabel}
          </button>
          <button className="btn-ghost" onClick={onBackToLevels}>
            Back to War Room
          </button>
        </div>

        {result.passed && (
          <div className="mt-7 border-t border-line pt-5 text-sm text-dim">
            {level.bridge}
          </div>
        )}
      </div>
    </div>
  );
}
