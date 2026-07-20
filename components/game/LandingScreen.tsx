interface LandingScreenProps {
  onEnter: () => void;
  onShare: () => void;
}

const PILLARS = [
  {
    title: "Novice to Institutional",
    body: "Begin knowing nothing. Finish thinking like the desk on the other side of your trade.",
  },
  {
    title: "No Action Is a Position",
    body: "Some scenarios are won by refusing to act — a lesson many traders only learn after costly mistakes.",
  },
  {
    title: "Two Scores, One Truth",
    body: "Decision Capital measures outcomes. Discipline shows whether your process can be repeated.",
  },
  {
    title: "Agentic Guidance",
    body: "Sam reacts to every route you choose, explaining the reason, the danger, or the consequence.",
  },
];

const PROOF = [
  { b: "25", label: "coached decisions" },
  { b: "Instant", label: "explanations" },
  { b: "Personal", label: "decision profile" },
  { b: "No money", label: "at risk" },
];

export default function LandingScreen({ onEnter, onShare }: LandingScreenProps) {
  return (
    <div className="py-16 text-center">
      <span className="kicker">An Aureus Logic™ Training Experience</span>

      <h1 className="mt-6 font-serif text-[clamp(30px,5.4vw,52px)] font-semibold leading-[1.15] tracking-wide text-ink">
        The Market Does Not Reward Effort.
        <br />
        <span className="text-gold">It Rewards Governed Decisions.</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-[17px] text-dim">
        Five levels. Twenty five live decision scenarios. Four routes through every one of
        them: right, partially right, wrong, and catastrophically wrong. Your guide is Sam
        Onigbanjo, inventor of Aureus Logic and author of The Banker&apos;s Code. Your job is
        not to predict the market. Your job is to govern your own Actions and Results.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button className="btn" onClick={onEnter}>
          Enter The War Room
        </button>
        <button className="btn-ghost" onClick={onShare}>
          Share This Challenge
        </button>
      </div>

      <div
        className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2.5"
        aria-label="What beginners receive"
      >
        {PROOF.map((p) => (
          <span
            key={p.label}
            className="rounded-full border border-line bg-panel/70 px-3.5 py-1.5 text-xs text-dim"
          >
            <b className="font-semibold text-gold-light">{p.b}</b> {p.label}
          </span>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p) => (
          <div key={p.title} className="panel p-5 text-left">
            <h3 className="font-serif text-base text-gold-light">{p.title}</h3>
            <p className="mt-2 text-sm text-dim">{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
