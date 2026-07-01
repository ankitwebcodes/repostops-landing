import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Bio */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white shadow-[0_0_10px_rgba(99,102,241,0.3)]">
                RO
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Repost<span className="text-indigo-500">Ops</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-400 max-w-sm">
              The professional workflow operating system for social creators, agencies, and teams to track and organize repost tasks, content schedules, and activity feeds in one dashboard.
            </p>
            <div className="text-xs text-zinc-500">
              © {currentYear} RepostOps. All rights reserved.
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Legal & Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/acceptable-use" className="hover:text-white transition-colors">
                  Acceptable Use Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li className="pt-2 text-xs">
                Email:{" "}
                <a href="mailto:support@repostops.xyz" className="text-indigo-400 hover:text-indigo-300 hover:underline">
                  support@repostops.xyz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer / Independent Product Warning */}
        <div className="mt-12 pt-8 border-t border-zinc-900 text-center text-xs text-zinc-600 max-w-4xl mx-auto space-y-2">
          <p>
            Disclaimer: RepostOps is an independent software product and is not affiliated with, authorized, maintained, sponsored, or endorsed by X/Twitter or any third-party social media platform. All product names, logos, brands, and trademarks are property of their respective owners.
          </p>
          <p>
            Domain: <span className="text-zinc-500 font-mono">repostops.xyz</span> • Designed for lawful productivity and workflow management.
          </p>
        </div>
      </div>
    </footer>
  );
}
