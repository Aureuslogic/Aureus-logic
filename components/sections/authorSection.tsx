import Image from "next/image";
import styles from "./styles.module.css"

export default function AuthorSection() {
  return (
    <section id="author" className="py-20 bg-panel">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-4 flex flex-col items-center text-center">
          <div className="w-48 h-48 rounded-full mb-6 overflow-hidden border-4 border-gold shadow-xl">
            <Image src="/assets/author.jpg" alt="Sam Onigbanjo" width={500} height={500} className={styles.imageStyles} />
          </div>
          <h3 className="font-serif font-bold text-2xl text-ink">Sam Onigbanjo</h3>
          <p className="text-xs tracking-widest uppercase text-gold mt-2 font-bold">
            Inventor of Aureus Logic
          </p>
          <p className="text-xs text-dim mt-1">
            Creator of &quot;The Banker&apos;s Code&quot;
          </p>
        </div>

        <div className="md:col-span-8">
          <h2 className="text-3xl font-serif font-bold mb-6 text-ink">
            From the Inventor
          </h2>
          <div className="space-y-4 text-dim leading-relaxed">
            <p className="italic text-lg text-ink">
              &quot;I did not create Aureus Logic to trade for people. I
              authored it to govern decision making under uncertainty.&quot;
            </p>
            <p>
              After years in corporate strategy and capital markets I observed
              the same pattern repeatedly. Intelligent people making poor
              decisions under pressure. Not because they lacked knowledge. But
              because they lacked a decision asset.
            </p>
            <p className="font-bold text-ink">Systems beat luck every time.</p>
            <p>
              Aureus Logic is the non linear decision framework I wished existed
              earlier in my career.
            </p>
            <div className="p-4 bg-panel-2 border-l-4 border-gold rounded-r">
              <p className="font-bold text-ink">The Real Edge</p>
              <p className="text-sm text-dim">
                Most AI accelerates action. Aureus Logic governs it. That
                difference is where capital survives long enough to compound.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}