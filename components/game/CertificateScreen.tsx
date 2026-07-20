"use client";

import { useState } from "react";

interface CertificateScreenProps {
  sealed: boolean;
  holderName: string | null;
  onSeal: (name: string) => void;
  onShare: () => void;
  onPlayAgain: () => void;
}

export default function CertificateScreen({
  sealed,
  holderName,
  onSeal,
  onShare,
  onPlayAgain,
}: CertificateScreenProps) {
  const [name, setName] = useState(holderName ?? "");

  const handleSeal = () => {
    if (name.trim().length === 0) return;
    onSeal(name.trim());
  };

  return (
    <div className="py-12">
      <div
        className="mx-auto max-w-2xl rounded border-2 border-gold p-11 text-center"
        style={{
          background:
            "linear-gradient(rgba(201,162,39,.04), transparent 40%), var(--color-panel)",
        }}
      >
        <div className="font-serif text-3xl tracking-[0.3em] text-gold">A · L</div>
        <h2 className="mt-3.5 font-serif text-3xl text-ink">Decision Governance Completed</h2>
        <p className="mt-2 text-dim">This certifies that</p>

        {!sealed ? (
          <div className="mt-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={40}
              className="rounded border border-line bg-panel-2 px-4 py-2.5 text-center font-serif text-base text-ink outline-none focus:border-gold"
            />
            <br />
            <button className="btn-ghost !px-[22px] !py-2.5 mt-3.5" onClick={handleSeal}>
              Seal Certificate
            </button>
          </div>
        ) : (
          <div className="my-4 inline-block border-b border-gold px-7 py-2 font-serif text-2xl text-gold-light">
            {holderName}
          </div>
        )}

        <p className="mx-auto mt-4 max-w-md text-sm text-dim">
          has completed all five levels of{" "}
          <b className="text-ink">Aureus Logic™ Decision Governance: The Game</b>,
          demonstrating the institutional edge: risk framed before opportunity, restraint
          applied at the correct moment, and the understanding that no action is a position.
        </p>

        <p className="mt-4 font-serif italic text-gold-light">
          &quot;Systems beat luck every time.&quot; Sam Onigbanjo, Inventor of Aureus Logic
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            className="btn"
            href="https://www.aureuslogic.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Continue to The Banker&apos;s Code
          </a>
          <button className="btn-ghost" onClick={onShare}>
            Challenge a Friend
          </button>
          <button className="btn-ghost" onClick={onPlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
