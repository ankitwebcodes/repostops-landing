import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | RepostOps",
  description: "Learn about how RepostOps handles your data. Read our policy on data collection, storage, secure billing processing, and user rights.",
};

export default function Privacy() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl mb-2">Privacy Policy</h1>
        <p className="text-zinc-500 text-xs sm:text-sm mb-8 font-mono">Last Updated: July 1, 2026</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm sm:text-base">
          
          {/* Introduction */}
          <p>
            At RepostOps (repostops.xyz), we respect your privacy and are committed to protecting the data you share with us. This Privacy Policy describes how we collect, store, share, and protect your information when you access our dashboard or use our Chrome extension helper.
          </p>

          {/* 1. Information We Collect */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">1. Information We Collect</h2>
            <p>
              We only collect data that is essential for providing, optimizing, and securing our creator task workflow dashboard services.
            </p>
          </section>

          {/* 2. Account Information */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">2. Account Information</h2>
            <p>
              When you sign up or register a workspace, we collect your email address and profile preferences. This details are used to identify your session and route workspace settings correctly.
            </p>
          </section>

          {/* 3. Billing Information Handled by Payment Provider */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">3. Billing Information</h2>
            <p>
              All subscription checkouts are handled securely via our verified third-party payment gateways. 
            </p>
            <p className="font-semibold text-indigo-400">
              Please note: Payment details are processed entirely by our secure payment provider partners. RepostOps does not store or have access to your full credit card number, security codes, or billing details.
            </p>
          </section>

          {/* 4. Product Usage Data */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">4. Product Usage Data</h2>
            <p>
              We compile basic statistics about your workflow actions, including the number of tasks in your queue, connected account tags, and operational logs showing task timestamps. This allows us to sync status feeds between your browser extension and your web dashboard.
            </p>
          </section>

          {/* 5. Cookies/Local Storage */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">5. Cookies & Local Storage</h2>
            <p>
              We use secure session cookies and local browser storage to keep you authenticated inside the extension and dashboard. You can configure your browser to decline cookies, but please note that this will disrupt extension-to-dashboard sync.
            </p>
          </section>

          {/* 6. How We Use Data */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">6. How We Use Data</h2>
            <p>
              We utilize collected information to:
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-4 text-zinc-400">
              <li>Create and manage your workspace dashboards and team seats.</li>
              <li>Sync content task status logs across your Chrome extension.</li>
              <li>Analyze general platform performance to roll out upgrades and stability hotfixes.</li>
              <li>Detect and prevent spam, policy violations, or inauthentic usage.</li>
            </ul>
          </section>

          {/* 7. Data Sharing */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">7. Data Sharing</h2>
            <p>
              We do not sell, trade, or lease user data to third parties. We share workspace data only with trusted infrastructure subprocessors (such as hosting and database providers, and payment processors) strictly to run our SaaS system under rigorous confidentiality agreements.
            </p>
          </section>

          {/* 8. Data Retention */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">8. Data Retention</h2>
            <p>
              We retain account and task log data for as long as your workspace remains active. If you cancel your plan or request deletion, we will delete or anonymize all associated records from our servers within 30 days, subject to any legal tax or billing compliance obligations.
            </p>
          </section>

          {/* 9. User Rights */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">9. User Rights</h2>
            <p>
              Depending on your location, you may have rights under the GDPR, CCPA, or other regional regulations. These rights include access to the specific data we hold, requesting corrections, requesting complete workspace deletion, or restricting data export.
            </p>
          </section>

          {/* 10. Contact */}
          <section className="space-y-3 pt-6 border-t border-zinc-900">
            <h2 className="text-xl font-bold text-white">10. Contact</h2>
            <p>
              For privacy-related requests or to exercise your user rights, please write to us at:{" "}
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
