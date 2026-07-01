"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Plans & Options</span>
            <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
              Simple, transparent pricing.
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Select the operations tier that matches your team scale. Cancel or adjust your seats at any time.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-8 flex flex-col justify-between shadow-lg hover:border-zinc-800 transition-all">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Starter</h3>
                  <p className="text-xs text-zinc-400 mt-1">For solo creators</p>
                </div>
                <div className="flex items-baseline text-white">
                  <span className="text-4xl font-extrabold tracking-tight">$9</span>
                  <span className="ml-1 text-sm font-semibold text-zinc-400">/month</span>
                </div>
                <ul className="space-y-3.5 text-sm text-zinc-400 border-t border-zinc-900 pt-6">
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Chrome extension access
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    1 to 3 X accounts allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Single device allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Basic task queue
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Activity tracking
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Email support
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/login"
                  className="w-full inline-flex h-11 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-semibold text-white transition-all hover:bg-zinc-800"
                >
                  Start with RepostOps
                </Link>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="rounded-2xl border-2 border-indigo-600 bg-zinc-950 p-8 flex flex-col justify-between shadow-2xl relative">
              <span className="absolute -top-3 right-6 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white uppercase tracking-wider">
                Popular
              </span>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Pro</h3>
                  <p className="text-xs text-zinc-400 mt-1">For growing creators and teams</p>
                </div>
                <div className="flex items-baseline text-white">
                  <span className="text-4xl font-extrabold tracking-tight">$19</span>
                  <span className="ml-1 text-sm font-semibold text-zinc-400">/month</span>
                </div>
                <ul className="space-y-3.5 text-sm text-zinc-400 border-t border-zinc-900 pt-6">
                  <li className="flex items-center gap-2.5 text-zinc-200">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Everything in Starter
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    3 to 5 accounts allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Single device
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Multiple workspace support
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Advanced task status
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Priority support
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/login"
                  className="w-full inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-indigo-500/20"
                >
                  Start with RepostOps
                </Link>
              </div>
            </div>

            {/* Agency Plan */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-8 flex flex-col justify-between shadow-lg hover:border-zinc-800 transition-all">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Agency</h3>
                  <p className="text-xs text-zinc-400 mt-1">For teams and agencies</p>
                </div>
                <div className="flex items-baseline text-white">
                  <span className="text-4xl font-extrabold tracking-tight">$49</span>
                  <span className="ml-1 text-sm font-semibold text-zinc-400">/month</span>
                </div>
                <ul className="space-y-3.5 text-sm text-zinc-400 border-t border-zinc-900 pt-6">
                  <li className="flex items-center gap-2.5 text-zinc-200">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Everything in Pro
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Unlimited accounts allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    On 3 devices allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Team workflow management
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Client organization
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Higher usage limits
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/login"
                  className="w-full inline-flex h-11 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-semibold text-white transition-all hover:bg-zinc-800"
                >
                  Start with RepostOps
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-zinc-500">
            Cancel anytime. Subscription handled securely.
          </div>

          {/* Secure Trust Badges */}
          <div className="border-t border-zinc-900 pt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="mx-auto h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                🔒
              </div>
              <h4 className="text-sm font-semibold text-white">SSL Encrypted Payments</h4>
              <p className="text-xs text-zinc-400">All data transactions are protected with high-grade HTTPS security layers.</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                🔄
              </div>
              <h4 className="text-sm font-semibold text-white">Cancel Anytime</h4>
              <p className="text-xs text-zinc-400">Downgrade or terminate your plan with a single click inside billing settings.</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                🤝
              </div>
              <h4 className="text-sm font-semibold text-white">Rule Compliance</h4>
              <p className="text-xs text-zinc-400">Built exclusively for lawful team organization and creator workspace flows.</p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
