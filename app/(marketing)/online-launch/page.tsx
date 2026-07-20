export default function AureusLogicLaunch() {
  return (
    <div className="min-h-screen bg-navy text-ink">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Intro */}
        <div className="mb-16">
          <span className="kicker mb-6">Online Launch</span>
          <h1 className="mt-6 mb-6 font-serif text-4xl md:text-5xl font-bold">
            Aureus Logic, <span className="text-gold-gradient">Live Online</span>
          </h1>
          <p className="text-dim mb-6 leading-relaxed">
            Following the in-person launch at 22 Bishopsgate in the City of London in January this year,
            we are now opening Aureus Logic to a wider audience through an exclusive online launch.
          </p>
          <p className="text-ink leading-relaxed mb-6">
            Aureus Logic is an Agentic AI decision framework designed to help traders understand and
            navigate the capital markets with greater clarity, structure, and discipline.
          </p>
          <p className="text-dim leading-relaxed">
            In a marketplace defined by speed and noise, Aureus Logic provides a structured way to
            interpret real-time liquidity and market behaviour, reducing emotional bias and supporting
            more consistent decision making. It is built for those who prioritise precision, reasoning,
            and agentic execution over guesswork.
          </p>
        </div>

        {/* What to Expect */}
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-bold mb-8 text-gold-light">
            What to Expect
          </h2>

          <div className="space-y-6">
            <div className="border-l-2 border-gold pl-6">
              <h3 className="text-lg font-medium mb-2 text-ink">Fireside Conversation</h3>
              <p className="text-dim">
                A strategic discussion on the decision logic required to trade effectively in 2026.
              </p>
            </div>

            <div className="border-l-2 border-gold pl-6">
              <h3 className="text-lg font-medium mb-2 text-ink">Live Demonstration</h3>
              <p className="text-dim">
                A practical walkthrough showing how Aureus Logic interprets market conditions in real time.
              </p>
            </div>

            <div className="border-l-2 border-gold pl-6">
              <h3 className="text-lg font-medium mb-2 text-ink">Live Insights</h3>
              <p className="text-dim">
                Reflections from early users on how decision clarity is changing the way they trade.
              </p>
            </div>
          </div>
        </section>

        {/* Event Details */}
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-bold mb-8 text-gold-light">
            Event Details
          </h2>

          <div className="panel p-8">
            <div className="grid gap-4">
              <div>
                <span className="text-dim text-sm">Date</span>
                <p className="text-ink text-lg">Thursday, 26 February 2026</p>
              </div>
              <div>
                <span className="text-dim text-sm">Time</span>
                <p className="text-ink text-lg">7:00 PM to 8:30 PM</p>
              </div>
              <div>
                <span className="text-dim text-sm">Venue</span>
                <p className="text-ink text-lg">Zoom</p>
              </div>
            </div>
          </div>
        </section>

        {/* Registration */}
        <section>
          <h2 className="font-serif text-2xl font-bold mb-6 text-gold-light">
            Registration
          </h2>

          <p className="text-dim mb-8 leading-relaxed">
            This session is designed for traders and operators focused on the highest standards of performance.
          </p>

          <a
            href="https://zoom.us/meeting/register/f6fdgUolQBO57cTqOnBxQw"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Register Here
          </a>
        </section>
      </main>
    </div>
  );
}
