"use client";

import { useState, type FormEvent } from "react";

interface CaptureScreenProps {
  onSubmit: () => void;
}

const NEEDS = [
  "I'm brand new and need a proper foundation",
  "I keep losing money and don't know why",
  "Risk management and discipline",
  "Reading market structure like the institutions",
  "Consistency and trading psychology",
  "Scaling an already profitable approach",
  "Other",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CaptureScreen({ onSubmit }: CaptureScreenProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [more, setMore] = useState("");
  const [contact, setContact] = useState("");
  const [showError, setShowError] = useState(false);

  const isValid = name.trim().length > 0 && EMAIL_RE.test(email) && need !== "" && contact !== "";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setShowError(true);
      return;
    }
    setShowError(false);
    onSubmit();
  };

  return (
    <div className="py-12">
      <div className="panel mx-auto max-w-xl p-9">
        <span className="kicker">Level I Passed · One Step Before Level II</span>
        <h2 className="mt-4 font-serif text-2xl font-bold text-ink">
          Join the Aureus Logic™ Inner Circle
        </h2>
        <p className="mt-2 text-[14.5px] text-dim">
          Level I is open to everyone. To continue, save your progress and tell us what
          support would help most. Thirty seconds, then Foundations unlocks.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mt-4">
            <label htmlFor="capName" className="mb-1.5 block text-[11px] uppercase tracking-[0.15em] text-gold">
              Your Name
            </label>
            <input
              id="capName"
              type="text"
              maxLength={60}
              autoComplete="name"
              placeholder="e.g. Alex Mensah"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-line bg-panel-2 px-3.5 py-3 text-[15px] text-ink outline-none focus:border-gold"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="capEmail" className="mb-1.5 block text-[11px] uppercase tracking-[0.15em] text-gold">
              Your Email
            </label>
            <input
              id="capEmail"
              type="email"
              maxLength={80}
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-line bg-panel-2 px-3.5 py-3 text-[15px] text-ink outline-none focus:border-gold"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="capNeed" className="mb-1.5 block text-[11px] uppercase tracking-[0.15em] text-gold">
              Your Biggest Trading Need Right Now
            </label>
            <select
              id="capNeed"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              className="w-full rounded-md border border-line bg-panel-2 px-3.5 py-3 text-[15px] text-ink outline-none focus:border-gold"
            >
              <option value="">Select one</option>
              {NEEDS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <label htmlFor="capMore" className="mb-1.5 block text-[11px] uppercase tracking-[0.15em] text-gold">
              Anything Else? (optional)
            </label>
            <textarea
              id="capMore"
              rows={2}
              maxLength={300}
              placeholder="One sentence about where you're stuck"
              value={more}
              onChange={(e) => setMore(e.target.value)}
              className="w-full rounded-md border border-line bg-panel-2 px-3.5 py-3 text-[15px] text-ink outline-none focus:border-gold"
            />
          </div>

          <div className="mt-4">
            <span className="mb-1.5 block text-[11px] uppercase tracking-[0.15em] text-gold">
              Would you like us to contact you about The Banker&apos;s Code?
            </span>
            <div className="flex flex-wrap gap-3">
              <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-[18px] py-2.5 text-sm text-ink ${contact === "Yes" ? "border-gold bg-gold/10" : "border-line bg-panel-2"}`}>
                <input
                  type="radio"
                  name="capContact"
                  value="Yes"
                  checked={contact === "Yes"}
                  onChange={() => setContact("Yes")}
                />
                Yes, contact me
              </label>
              <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-[18px] py-2.5 text-sm text-ink ${contact === "No" ? "border-gold bg-gold/10" : "border-line bg-panel-2"}`}>
                <input
                  type="radio"
                  name="capContact"
                  value="No"
                  checked={contact === "No"}
                  onChange={() => setContact("No")}
                />
                No, just let me play
              </label>
            </div>
          </div>

          {showError && (
            <div className="mt-3 text-sm text-danger">
              Please complete your name, a valid email, your biggest need, and the contact question.
            </div>
          )}

          <div className="mt-5">
            <button type="submit" className="btn">
              Unlock Level II · Foundations
            </button>
          </div>

          <p className="mt-3.5 text-[11.5px] leading-relaxed text-dim">
            We use your details to respond to your trading need and, only if you said yes, to
            contact you about Aureus Logic. No spam, no sharing with third parties,
            unsubscribe anytime. See our privacy policy for details.
          </p>
        </form>
      </div>
    </div>
  );
}
