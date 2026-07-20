import { formatCurrency } from "@/lib/game/format";

interface GameHeaderProps {
  capital: number | null;
  discipline: number | null;
}

export default function GameHeader({ capital, discipline }: GameHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-line py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold font-serif text-xl text-gold">
          A
        </div>
        <div className="font-serif text-lg tracking-wide text-ink">
          AUREUS LOGIC<span className="align-super text-[9px] text-gold">™</span>
          <small className="block text-[10px] font-sans uppercase tracking-[0.3em] text-gold">
            Decision Governance: The Game
          </small>
        </div>
      </div>

      {capital !== null && discipline !== null && (
        <div className="hidden items-center gap-5 text-sm text-dim sm:flex">
          <div>
            Decision Capital{" "}
            <b className="font-serif text-base tabular-nums text-gold-light">
              {formatCurrency(capital)}
            </b>
          </div>
          <div>
            Discipline{" "}
            <b className="font-serif text-base tabular-nums text-gold-light">
              {Math.round(discipline)}
            </b>
          </div>
        </div>
      )}
    </header>
  );
}
