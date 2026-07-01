import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Acceptable Use Policy | RepostOps",
  description: "Read the Acceptable Use Policy for RepostOps. Review our guidelines for responsible social media workflow tracking and creator organization.",
};

export default function AcceptableUse() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl mb-2">Acceptable Use Policy</h1>
        <p className="text-zinc-500 text-xs sm:text-sm mb-8 font-mono">Last Updated: July 1, 2026</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm sm:text-base">
          
          {/* Introduction */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">1. Permitted Use</h2>
            <p>
              RepostOps is designed and operated exclusively to provide a structured place for creators, teams, and social media managers to organize content workflows, assign checklists, verify tasks, and track internal activity. Our tool aims to improve day-to-day productivity and reduce manual disorganization.
            </p>
          </section>

          {/* Third-Party Platform Rules */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">2. Adherence to Third-Party Rules</h2>
            <p>
              RepostOps dashboard tasks exist for internal coordination. Any interactions, scheduling, or publication actions triggered manually by users on third-party websites must strictly adhere to the terms, developer policies, automated interaction caps, and safety guidelines of those platforms (including X/Twitter).
            </p>
          </section>

          {/* Prohibited Activities */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white border-b border-zinc-900 pb-2">3. Prohibited Use Cases</h2>
            <p>
              To maintain system integrity and payment processor security, any utilization of our workflow tool to coordinate, log, or manage the following activities is strictly prohibited.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-white">No Spam & Mass Feeds</h4>
                <p className="text-xs text-zinc-400">
                  Using task lists to coordinate coordinated duplicate posts, automated mass text submissions, or unwanted messaging feeds is banned.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-white">No Fake Engagement</h4>
                <p className="text-xs text-zinc-400">
                  You may not use our tool to log, purchase, sell, or trade artificial interactions, followers, likes, or fake repost actions.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-white">No Traffic Selling</h4>
                <p className="text-xs text-zinc-400">
                  Utilizing our platform to trade or sell web clicks, social media traffic distribution, or coordinate artificial engagement metrics is prohibited.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-white">No Metrics Manipulation</h4>
                <p className="text-xs text-zinc-400">
                  Coordinating tasks to artificially manipulate trending topics, recommendation engines, or hashtag impressions is banned.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-white">No Unauthorized Automation</h4>
                <p className="text-xs text-zinc-400">
                  Integrating scraper bots, click-automation tools, or macro scripts to perform platform actions without manual human oversight.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-white">No Security Bypassing</h4>
                <p className="text-xs text-zinc-400">
                  Attempting to bypass third-party rate limits, API restriction layers, or security verification portals is strictly forbidden.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-1.5 sm:col-span-2">
                <h4 className="text-sm font-bold text-white">No Illegal, Abusive, or Exploitative Activities</h4>
                <p className="text-xs text-zinc-400">
                  We maintain zero tolerance for adult exploitation, hateful messages, illegal schemes, unauthorized data mining, or content violating copyright protections.
                </p>
              </div>
            </div>
          </section>

          {/* Reporting Policy Abuse */}
          <section className="space-y-3 pt-6 border-t border-zinc-900">
            <h2 className="text-xl font-bold text-white">4. Reporting Violations</h2>
            <p>
              If you discover a workspace utilizing our browser extension to coordinate prohibited actions, please contact our trust and safety desk at:{" "}
              <a href="mailto:support@repostops.xyz" className="text-indigo-400 hover:text-indigo-300 font-semibold underline">
                support@repostops.xyz
              </a>. Suspicious workspaces will be reviewed and suspended immediately.
            </p>
          </section>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
