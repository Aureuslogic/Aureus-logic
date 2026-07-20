import { FX, LEVELS, STARTING_CAPITAL } from "@/lib/game/data";
import { formatCurrency, formatSigned, formatSignedCurrency } from "@/lib/game/format";
import { VERDICT_STYLES } from "@/lib/game/verdictStyles";
import type { RouteOption, Scenario } from "@/lib/game/types";

interface AttemptView {
  levelIndex: number;
  scenarioIndex: number;
  capital: number;
  discipline: number;
  options: RouteOption[];
  answer: RouteOption | null;
}

interface GameScreenProps {
  attempt: AttemptView;
  scenario: Scenario;
  onChooseRoute: (option: RouteOption) => void;
  onContinue: () => void;
  onExit: () => void;
}

const ROUTE_KEYS = ["A", "B", "C", "D"];

export default function GameScreen({
  attempt,
  scenario,
  onChooseRoute,
  onContinue,
  onExit,
}: GameScreenProps) {
  const level = LEVELS[attempt.levelIndex];
  const totalScenarios = level.scenarios.length;
  const capitalPct = Math.max(0, Math.min(100, (attempt.capital / STARTING_CAPITAL) * 100));
  const trackPct = ((attempt.scenarioIndex + 1) / totalScenarios) * 100;
  const answered = attempt.answer;
  const effect = answered ? FX[answered.v] : null;

  return (
    <div className="py-8">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            {level.tag}
          </span>
          <h2 className="font-serif text-xl text-ink">{level.name}</h2>
        </div>
        <button className="btn-ghost !px-5 !py-2.5" onClick={onExit}>
          Exit Level
        </button>
      </div>

      <div className="my-4 flex flex-wrap gap-5">
        <div className="min-w-[200px] flex-1">
          <label className="flex justify-between text-[11px] uppercase tracking-[0.15em] text-dim">
            Decision Capital
            <b className="font-serif text-sm tabular-nums text-gold-light">
              {formatCurrency(attempt.capital)}
            </b>
          </label>
          <div className="mt-1.5 h-[7px] overflow-hidden rounded-full bg-panel-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7a6516] to-gold transition-all duration-500"
              style={{ width: `${capitalPct}%` }}
            />
          </div>
        </div>
        <div className="min-w-[200px] flex-1">
          <label className="flex justify-between text-[11px] uppercase tracking-[0.15em] text-dim">
            Discipline
            <b className="font-serif text-sm tabular-nums text-gold-light">
              {Math.round(attempt.discipline)}
            </b>
          </label>
          <div className="mt-1.5 h-[7px] overflow-hidden rounded-full bg-panel-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1d5f8a] to-[#3aa0e0] transition-all duration-500"
              style={{ width: `${attempt.discipline}%` }}
            />
          </div>
        </div>
      </div>

      <div className="text-xs uppercase tracking-widest text-dim">
        Scenario {attempt.scenarioIndex + 1} of {totalScenarios}
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gold transition-all duration-300"
          style={{ width: `${trackPct}%` }}
        />
      </div>

      <div className="panel mt-4 p-6">
        <div className="mb-2.5 font-serif text-lg text-gold-light">{scenario.t}</div>
        <div className="text-[15.5px] leading-relaxed text-ink">{scenario.s}</div>
        <div className="mt-3.5 text-[15px] font-bold text-gold">{scenario.q}</div>
        <div className="mt-4 flex items-center gap-2 text-[11.5px] text-dim">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-success text-success">
            ✓
          </span>
          Fair-choice design: answer order is randomised and length is not a clue.
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {attempt.options.map((option, i) => {
            const isChosen = answered?.t === option.t;
            const revealed = !!answered;
            const style = revealed && isChosen ? VERDICT_STYLES[option.v] : null;
            return (
              <button
                key={option.t}
                disabled={revealed}
                onClick={() => onChooseRoute(option)}
                className={`flex min-h-[112px] w-full items-start gap-3.5 rounded-lg border p-4 text-left text-[14.5px] leading-relaxed transition-all ${
                  style
                    ? `${style.border} ${style.bg} text-ink`
                    : "border-line bg-panel-2 text-ink hover:border-gold hover:bg-[#15233e]"
                } ${revealed && !isChosen ? "opacity-55" : ""} disabled:cursor-default`}
              >
                <span className="flex h-[30px] min-w-[30px] items-center justify-center rounded-full border border-gold font-serif text-base text-gold">
                  {ROUTE_KEYS[i]}
                </span>
                <span className="flex min-h-[78px] items-center">{option.t}</span>
              </button>
            );
          })}
        </div>
      </div>

      {answered && effect && (
        <div
          className={`mt-4 rounded-xl border p-5 ${VERDICT_STYLES[answered.v].border}`}
          aria-live="polite"
        >
          <span
            className={`mb-3 inline-block rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] ${VERDICT_STYLES[answered.v].badgeBg} ${VERDICT_STYLES[answered.v].text}`}
          >
            {effect.badge}
          </span>
          <div className="text-[15px] text-ink">{answered.w}</div>
          <div className="mt-2.5 text-[13px] tabular-nums text-dim">
            Decision Capital {formatSignedCurrency(effect.cap)} · Discipline{" "}
            {formatSigned(effect.dis)} · Score {formatSigned(effect.pts)}
          </div>
          <div className="mt-4">
            <button className="btn" onClick={onContinue}>
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
