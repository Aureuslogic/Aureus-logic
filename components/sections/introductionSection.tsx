import { XCircle, CheckCircle } from "lucide-react";

export default function IntroductionSection() {
  return (
    <section
      id="framework"
      className="py-20 bg-panel-2 text-ink relative overflow-hidden border-y border-line"
    >
      {/* Abstract background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold opacity-5 rounded-l-full translate-x-1/3"></div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">
          Introducing <span className="text-gold">Aureus Logic</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-12 text-left">
          <div className="p-6 border border-line rounded bg-panel/60 backdrop-blur-sm">
             <XCircle className="w-8 h-8 text-danger mb-4" />
            <p className="font-bold text-lg mb-2 text-ink">Not a Trading Bot/ Not a Platform</p>
            <p className="text-dim text-sm">
              It does not automate execution or place orders for you.
            </p>
          </div>
          <div className="p-6 border border-line rounded bg-panel/60 backdrop-blur-sm">
             <XCircle className="w-8 h-8 text-danger mb-4" />
            <p className="font-bold text-lg mb-2 text-ink">Non Advisory</p>
            <p className="text-dim text-sm">
              It is not execution software or a broker interface.
            </p>
          </div>
          <div className="p-6 border border-gold rounded bg-gold/10 backdrop-blur-sm">
           <CheckCircle className="w-8 h-8 text-gold mb-4" />
            <p className="font-bold text-lg mb-2 text-gold-light">
              It Governs Judgement & Educational
            </p>
            <p className="text-ink/80 text-sm">
              A non linear decision asset framework, expressed through Agentic
              AI.
            </p>
          </div>
        </div>

        <p className="text-xl md:text-2xl max-w-4xl mx-auto font-light leading-relaxed text-dim">
          &quot;Aureus Logic continuously evaluates market conditions and determines
          whether any action is justified at all. Sometimes the appropriate
          outcome is a position.{" "}
          <span className="text-gold-light font-medium">
            Often the appropriate outcome is no action.
          </span>{" "}
          That distinction preserves capital.&quot;
        </p>
      </div>
    </section>
  );
}
