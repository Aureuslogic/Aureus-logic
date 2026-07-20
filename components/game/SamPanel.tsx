"use client";

import { useTypewriter } from "@/lib/game/useTypewriter";

interface SamPanelProps {
  message: string;
  showHintButton: boolean;
  onHint: () => void;
}

function TypedMessage({ text }: { text: string }) {
  const { displayed, done } = useTypewriter(text);
  return (
    <>
      {displayed}
      {!done && <span className="ml-0.5 animate-pulse text-gold">▍</span>}
    </>
  );
}

export default function SamPanel({ message, showHintButton, onHint }: SamPanelProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold bg-navy/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[980px] items-start gap-3.5 px-5 py-3.5">
        <div className="flex h-11 min-w-11 items-center justify-center rounded-full border-[1.5px] border-gold bg-[radial-gradient(circle_at_35%_30%,#2a3a5e,#101a30)] font-serif text-sm text-gold-light">
          SO
        </div>
        <div className="flex-1">
          <div className="hidden text-[11px] uppercase tracking-[0.15em] text-gold sm:block">
            Sam Onigbanjo <span className="text-dim">· Agentic Guide · Inventor of Aureus Logic</span>
          </div>
          <div className="min-h-[22px] text-[13px] leading-snug text-ink line-clamp-2 sm:text-[14.5px] sm:leading-normal sm:line-clamp-none">
            {/* keyed on the message itself so a new line types out fresh */}
            <TypedMessage key={message} text={message} />
          </div>
        </div>
        {showHintButton && (
          <button
            onClick={onHint}
            className="hidden shrink-0 rounded-full border border-line px-4 py-1.5 text-xs text-dim transition-colors hover:border-gold hover:text-gold-light sm:block"
          >
            Ask Sam for guidance
          </button>
        )}
      </div>
    </div>
  );
}
