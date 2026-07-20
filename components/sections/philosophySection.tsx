export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="py-20 border-y border-line bg-panel"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ink">
          Decision Governance{' '}
          <span className="text-gold-gradient">Over Speculation.</span>
        </h2>

        <div className="space-y-6 text-lg text-dim leading-relaxed">
          <p>
            Most traders are not failing because they lack information. <br />
            <strong className="text-ink">They are failing because they lack a decision framework.</strong>
          </p>
          <p className="italic">
            Charts are abundant. Indicators are endless. Opinions are constant.
          </p>
          <p>
            Yet decision quality continues to deteriorate. This is the paradox of
            modern trading: Linear tools operating in non linear environments.
          </p>

          <div className="my-10 h-px w-24 bg-gold mx-auto"></div>

          <p className="font-serif text-2xl text-ink">
            Aureus Logic exists to resolve this mismatch.
          </p>
          <p>
            Not by adding more signals. <br />
            But by introducing{' '}
            <strong className="text-ink">Institutional Decision Governance.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}