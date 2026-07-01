import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Refund Policy | RepostOps",
  description: "Read our Refund Policy. Understand our subscription cancelation guidelines, eligibility criteria, and 7-day refund window terms.",
};

export default function Refund() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl mb-2">Refund Policy</h1>
        <p className="text-zinc-500 text-xs sm:text-sm mb-8 font-mono">Last Updated: July 1, 2026</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm sm:text-base">
          
          {/* Main Policy Block */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/10 p-6 md:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white uppercase tracking-wider text-indigo-400">Standard Terms</h2>
            <p className="text-white font-medium text-base sm:text-lg leading-relaxed">
              &ldquo;Customers may request a refund within 7 days of purchase if they are unable to access the product or if a technical issue prevents normal use and our team cannot resolve it. Refunds are not provided for policy violations, misuse, abuse, or accounts terminated for prohibited activity. Customers may cancel their subscription at any time to avoid future billing.&rdquo;
            </p>
          </div>

          {/* Detailed Clarifications */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">Technical Issue Inability</h2>
            <p>
              To claim a refund under the technical issue clause, you must report the issue to our support team and allow up to 72 hours for our technical crew to debug or provide a resolution path. If we determine that the issue is due to a system bug on our end and cannot be resolved, a full refund will be initiated immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">Subscription Cancelations</h2>
            <p>
              Subscription cancellations take effect at the end of your current prepaid billing cycle. We do not provide prorated refunds for mid-month cancellations. To avoid future billing, you must cancel your subscription prior to your monthly renewal date.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-zinc-900">
            <h2 className="text-xl font-bold text-white">How to Submit a Request</h2>
            <p>
              To initiate a refund review, please contact billing support at{" "}
              <a href="mailto:support@repostops.xyz" className="text-indigo-400 hover:text-indigo-300 font-semibold underline">
                support@repostops.xyz
              </a>. Please write from your registered account email and include a brief description of the access difficulties or technical problems encountered.
            </p>
          </section>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
