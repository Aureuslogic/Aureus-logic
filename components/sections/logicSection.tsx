export default function LogicEngineSection() {
  const features = [
    {
      title: 'Multi Timeframe Structure',
      description:
        'Integrating market structure across fractals to ensure alignment.',
    },
    {
      title: 'Institutional Volume',
      description: 'Analysing liquidity conditions to avoid retail traps.',
    },
    {
      title: 'Volatility Regimes',
      description: 'Assessing risk asymmetry before opportunity validation.',
    },
    {
      title: 'Macro Economics',
      description:
        'Filtering for macroeconomic releases and geopolitical friction.',
    },
    {
      title: 'Instrument Relationships',
      description: 'Measuring strength and weakness dynamics across assets.',
    },
    {
      title: 'The Output',
      description:
        'Clear decision guidance. Reduction of cognitive load. Enforced discipline.',
      highlight: true,
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-ink">
          The Logic Engine
        </h2>
        <p className="text-dim">
          A bounded autonomous decision asset.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`${
              feature.highlight ? 'bg-panel-2' : 'bg-panel'
            } p-8 border border-line border-t-4 border-t-gold rounded-b-lg transition-colors hover:border-gold`}
          >
            <h4 className="font-bold text-lg mb-3 text-ink">
              {feature.title}
            </h4>
            <p
              className={`text-sm ${
                feature.highlight ? 'text-ink font-medium' : 'text-dim'
              }`}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}