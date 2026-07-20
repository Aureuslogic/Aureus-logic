import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-panel py-12 text-ink">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="font-serif font-bold text-xl mb-4 text-gold-light">
            AUREUS LOGIC
          </h3>
          <p className="text-dim">
            Moving traders from reaction to control through non linear decision
            governance.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-gold">Product</h4>
          <ul className="space-y-2 text-dim">
            <li>
              <a href="https://aureuslogic.com/#" className="hover:text-gold-light transition-colors">
                Aureus Logic Framework
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-light transition-colors">
                The Banker&apos;s Code Bundle
              </a>
            </li>
            <li>
              <Link href="/game" className="hover:text-gold-light transition-colors">
                War Room Access
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-gold">Legal</h4>
          <ul className="space-y-2 text-dim">
            <li>
              <Link href="/privacy-policy" className="hover:text-gold-light transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-gold-light transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/risk-disclosure" className="hover:text-gold-light transition-colors">
                Risk Disclosure
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-line text-center text-xs text-dim">
        &copy; {currentYear} Aureus Logic. All Rights Reserved. Aureus Logic is
        a decision support tool, not financial advice.
      </div>
    </footer>
  );
}
