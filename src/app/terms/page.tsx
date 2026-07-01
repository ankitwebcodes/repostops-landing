import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | RepostOps",
  description: "Read the Terms of Service for RepostOps. Learn about our creator workflow subscription rules, user conduct requirements, and compliance guidelines.",
};

export default function Terms() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl mb-2">Terms of Service</h1>
        <p className="text-zinc-500 text-xs sm:text-sm mb-8 font-mono">Last Updated: July 1, 2026</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm sm:text-base">
          
          {/* 1. Introduction */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">1. Introduction</h2>
            <p>
              Welcome to RepostOps (accessible via repostops.xyz). These Terms of Service govern your access to and use of our web dashboard, helper Chrome extension, APIs, and associated workflow software services. By creating an account or subscribing to our plans, you agree to be bound by these terms. If you disagree with any part of these terms, you must immediately cease all access and utilization of our services.
            </p>
          </section>

          {/* 2. Eligibility */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">2. Eligibility</h2>
            <p>
              You must be at least 18 years of age, or the age of legal majority in your jurisdiction, to register an account or purchase subscription seats on RepostOps. By accessing our services, you represent and warrant that you possess the full legal capacity to enter into a binding agreement with us and satisfy all eligibility criteria.
            </p>
          </section>

          {/* 3. Account Registration */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">3. Account Registration</h2>
            <p>
              To utilize our workspace operations, you must register a workspace account. You agree to provide accurate, complete, and current registration information. You are solely responsible for safeguarding the credentials associated with your account and for all activities that occur under your workspace API keys or login tokens.
            </p>
          </section>

          {/* 4. Subscription Billing */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">4. Subscription Billing</h2>
            <p>
              RepostOps operates on a subscription-based model. Subscription fees are billed in advance on a recurring monthly or annual basis depending on your selection. By choosing a plan (Starter, Pro, Agency), you authorize RepostOps and our secure third-party payment gateway partners to collect the designated subscription fees using your specified payment method.
            </p>
          </section>

          {/* 5. Cancellation */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">5. Cancellation</h2>
            <p>
              You may cancel your subscription at any time directly through your dashboard billing panel. Upon cancellation, your workspace access level will remain active on your current tier until the end of your pre-paid billing cycle, at which point it will automatically downgrade or deactivate.
            </p>
          </section>

          {/* 6. Acceptable Use */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">6. Acceptable Use</h2>
            <p>
              RepostOps is a productivity utility designed exclusively for legitimate team workflow organization, content scheduling organization, and internal activity log tracking. All features (including task queue status settings, creator organization, and Chrome extension pairing keys) must be used solely to organize internal team operations and authentic creator task checklists.
            </p>
          </section>

          {/* 7. Prohibited Use */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">7. Prohibited Use</h2>
            <p>
              You agree not to use RepostOps to engage in or facilitate any activities that violate applicable laws, breach platform rules, or compromise system integrity.
            </p>
            <p className="font-semibold text-indigo-400">
              Specifically, you represent and warrant that you will not use the service for:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 text-zinc-400">
              <li>Generating, organizing, or coordinating <strong className="text-zinc-300">fake engagement</strong>, likes, follows, or views.</li>
              <li>Orchestrating <strong className="text-zinc-300">spam</strong> workflows, coordinated duplicate posts, or bulk commercial messages.</li>
              <li>Engaging in <strong className="text-zinc-300">platform manipulation</strong> or attempts to artificially trend hashtags, queries, or topics.</li>
              <li><strong className="text-zinc-300">Selling traffic</strong>, buying/selling reposts, selling followers, or trading artificial interactions.</li>
              <li>Scraping private profile data, extracting restricted third-party data, or unauthorized automated crawling.</li>
              <li>Gaining unauthorized account access or utilizing credentials belonging to other users.</li>
              <li>Any <strong className="text-zinc-300">illegal activity</strong>, fraudulent schemes, or intellectual property violations.</li>
              <li>Promoting, hosting, or distributing adult content, hateful messages, abusive campaigns, or harmful material.</li>
            </ul>
          </section>

          {/* 8. Third-Party Platform Rules */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">8. Third-Party Platform Rules</h2>
            <p>
              Our dashboard helps you catalog task details. You are independently responsible for knowing and adhering to the Terms of Service, Developer Rules, and automation limits of all third-party platforms (including X/Twitter). RepostOps does not bypass, override, or alter external platform security controls. Any violation of third-party policies using our workflow tool is grounds for immediate termination of your service.
            </p>
          </section>

          {/* 9. Product Availability */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">9. Product Availability</h2>
            <p>
              While we aim to maintain continuous server availability, we do not guarantee uninterrupted operational status. We reserve the right to perform scheduled maintenance, update configurations, roll out hotfixes, or restrict features to guarantee security and platform alignment.
            </p>
          </section>

          {/* 10. Termination */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">10. Termination</h2>
            <p>
              We reserve the right to suspend or terminate your account and disable your workspace key at any time, without prior notice, if we determine that you have violated these Terms of Service, breached our Acceptable Use Policy, or engaged in prohibited inauthentic behavior.
            </p>
          </section>

          {/* 11. Limitation of Liability */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">11. Limitation of Liability</h2>
            <p>
              In no event shall RepostOps, its founders, employees, developers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages (including loss of profits, loss of data, social account suspensions, or service downtime) arising from your access to or use of our dashboard and Chrome extension helper.
            </p>
          </section>

          {/* 12. Contact */}
          <section className="space-y-3 pt-6 border-t border-zinc-900">
            <h2 className="text-xl font-bold text-white">12. Contact</h2>
            <p>
              For inquiries regarding these Terms or to report workspace abuse, please email our legal desk at:{" "}
              <a href="mailto:support@repostops.xyz" className="text-indigo-400 hover:text-indigo-300 font-semibold underline">
                support@repostops.xyz
              </a>.
            </p>
          </section>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
