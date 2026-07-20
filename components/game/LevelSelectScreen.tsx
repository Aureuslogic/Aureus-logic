import { Lock } from "lucide-react";
import type { LevelSummary } from "@/lib/game/useGameEngine";

interface LevelSelectScreenProps {
  levels: LevelSummary[];
  onStartLevel: (index: number) => void;
  onResetAll: () => void;
}

export default function LevelSelectScreen({
  levels,
  onStartLevel,
  onResetAll,
}: LevelSelectScreenProps) {
  const handleReset = () => {
    if (window.confirm("Reset all War Room progress? This cannot be undone.")) {
      onResetAll();
    }
  };

  return (
    <div className="py-10">
      <span className="kicker">Choose Your Level</span>
      <h1 className="mt-4 font-serif text-[clamp(24px,4vw,36px)] font-bold text-ink">
        Five Levels of Decision Governance
      </h1>
      <p className="mt-2 max-w-2xl text-dim">
        Each level holds five scenarios. Score 70 or above to unlock the next. Catastrophic
        routes drain your Decision Capital fast. If capital hits zero, the level restarts.
        Exactly like the real thing, except here the tuition is free.
      </p>

      <div className="mt-7 grid gap-3.5">
        {levels.map((level) => (
          <button
            key={level.index}
            disabled={level.locked}
            onClick={() => onStartLevel(level.index)}
            className={`flex items-center gap-4 rounded-xl border p-5 text-left transition-all ${
              level.locked
                ? "cursor-not-allowed border-line bg-panel opacity-45"
                : "border-line bg-panel hover:translate-x-1 hover:border-gold"
            }`}
          >
            <div className="min-w-[54px] text-center font-serif text-3xl text-gold">
              {String(level.index + 1).padStart(2, "0")}
            </div>
            <div className="flex-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                {level.tag}
              </span>
              <h3 className="font-serif text-lg text-ink">{level.name}</h3>
              <p className="mt-1 text-sm text-dim">{level.sub}</p>
            </div>
            <div className="min-w-[90px] text-right text-xs text-dim">
              {level.locked ? (
                <Lock className="ml-auto h-[18px] w-[18px]" />
              ) : level.completed ? (
                <span className="font-bold text-success">
                  Passed · {level.bestScore}
                </span>
              ) : (
                <span>Not attempted</span>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button className="btn-ghost" onClick={handleReset}>
          Reset All Progress
        </button>
      </div>
    </div>
  );
}
