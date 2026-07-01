"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DashboardMockup from "./components/DashboardMockup";

// Custom Accordion Component for FAQs
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-zinc-800 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none"
      >
        <span className="text-base font-semibold text-white sm:text-lg">{question}</span>
        <span className="ml-6 flex-shrink-0 text-zinc-400">
          {isOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </span>
      </button>
      <div
        className={`mt-2 overflow-hidden transition-all duration-350 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-zinc-400 leading-relaxed sm:text-base">{answer}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const features = [
    {
      title: "Repost Task Queue",
      description: "Keep track of content scheduling and shared items. Never lose a thread or content repost task in messy chat logs.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
    },
    {
      title: "Status Tracking",
      description: "Manage workflow statuses dynamically. Shift content tasks seamlessly from 'In Queue' to 'Reviewing' to 'Completed'.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Creator/Client Organization",
      description: "Separate tasks by creator profile or brand client. Ideal for social media managers and marketing agencies representing multiple names.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: "Chrome Extension Workflow",
      description: "Add items directly to your team queue with one click. A clean, native browser extension built for fast social media operations.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: "Activity Dashboard",
      description: "Review daily task history, team progress, and connected accounts at a glance. Visual statistics offer complete performance transparency.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: "Workspace Access Control",
      description: "Manage subscription seats, invite team members, and assign custom read/write permissions for specific creator dashboards.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white dashboard-grid-glow">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-400 border border-indigo-500/20 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            Version 2.0 Web Dashboard & Extension
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl max-w-4xl mx-auto leading-tight">
            Repost workflows, <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-500 bg-clip-text text-transparent">
              organized in one clean system.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            RepostOps helps creators, agencies, and teams manage repost tasks, track activity, and keep content operations organized through a Chrome extension and simple dashboard.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-xl bg-indigo-600 px-8 text-base font-semibold text-white shadow-xl shadow-indigo-600/20 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Early Access
            </Link>
            <Link
              href="#pricing"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 px-8 text-base font-semibold text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white hover:-translate-y-0.5 active:translate-y-0"
            >
              View Pricing
            </Link>
          </div>

          <div className="mt-4 text-xs text-zinc-500">
            Built for workflow organization. Not affiliated with X/Twitter.
          </div>

          {/* High Fidelity Visual Dashboard */}
          <div className="mt-16 sm:mt-20 max-w-5xl mx-auto">
            <DashboardMockup />
          </div>
        </div>

        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-0"></div>
      </section>

      {/* Problem Section */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Managing repost work manually gets messy fast.
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">
              Relying on direct messages, shared files, and spreadsheet tracking wastes hours and leaves room for human error.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 glow-card">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 mb-4 border border-red-500/20">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">Lost Tasks</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Repost requests get buried in multiple chat threads, spreadsheets, and shared notes.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 glow-card">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 mb-4 border border-red-500/20">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">No Status Tracking</h3>
              <p className="mt-2 text-sm text-zinc-400">
                No real-time way to know if a team member has finished a task or if it&apos;s still pending review.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 glow-card">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 mb-4 border border-red-500/20">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">Multi-Client Chaos</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Hard to isolate task feeds and settings when managing accounts for multiple creator clients.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 glow-card">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 mb-4 border border-red-500/20">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">Unstructured Workflow</h3>
              <p className="mt-2 text-sm text-zinc-400">
                No systemized queue checks, leaving team operations disorganized and slow to scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-zinc-900/30 border-t border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">The Solution</span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Bring your repost workflow into one operating system.
              </h2>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
                RepostOps gives teams a structured place to organize repost requests, assign work, track status, and manage daily activity without messy manual tracking.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded bg-indigo-500/10 flex items-center justify-center text-indigo-400 flex-shrink-0 mt-0.5 border border-indigo-500/20">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Dedicated Team Queues</h4>
                    <p className="text-xs text-zinc-400">Ensure every content task is documented, cataloged, and assigned.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded bg-indigo-500/10 flex items-center justify-center text-indigo-400 flex-shrink-0 mt-0.5 border border-indigo-500/20">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Real-Time Extension Sync</h4>
                    <p className="text-xs text-zinc-400">Review status and update queue items live while browsing.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 relative overflow-hidden shadow-xl">
              {/* Small mock design panel showing clean status list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                  <span className="text-xs font-bold text-white">Operational Flow Demo</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Status Updates</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/40 border border-zinc-900">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                      <span className="text-xs font-medium text-zinc-300">Campaign Post #14</span>
                    </div>
                    <span className="text-[10px] bg-indigo-500/15 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/25">Added to Queue</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/40 border border-zinc-900">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                      <span className="text-xs font-medium text-zinc-300">Brand Announcement Thread</span>
                    </div>
                    <span className="text-[10px] bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded border border-amber-500/25">Verifying Repost</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/40 border border-zinc-900">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                      <span className="text-xs font-medium text-zinc-300">API Launch Post</span>
                    </div>
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/25">Completed</span>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 border-t border-zinc-900 bg-zinc-950 relative scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Robust Features</span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineered for seamless creator workflows.
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Manage internal checklists, structure account delegation, and monitor operational task feeds with confidence.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div key={i} className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-8 hover:border-zinc-800 transition-all duration-300 glow-card flex flex-col justify-between">
                <div>
                  <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer">
                  <span>Learn more</span>
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 border-t border-zinc-900 bg-zinc-900/10 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Simple Process</span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get set up in three simple steps.
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Streamline your operation immediately. No complicated scripting or technical setup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="relative p-6 rounded-2xl border border-zinc-900 bg-zinc-950/50 space-y-4">
              <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                1
              </div>
              <h3 className="text-lg font-bold text-white">Install Chrome Extension</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Download the lightweight RepostOps extension directly from the Chrome Web Store and pin it to your browser toolbar.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-2xl border border-zinc-900 bg-zinc-950/50 space-y-4">
              <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                2
              </div>
              <h3 className="text-lg font-bold text-white">Connect RepostOps Account</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Log into your dashboard, create a workspace, and link your browser extension using your secure workspace API key.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-2xl border border-zinc-900 bg-zinc-950/50 space-y-4">
              <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                3
              </div>
              <h3 className="text-lg font-bold text-white">Organize and Track Tasks</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Input content items, assign priorities, and easily verify active and completed repost tasks from a unified operations dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance / Responsible Use Section */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/50 to-zinc-950 p-8 md:p-12 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/25 px-3 py-1 rounded-full text-xs font-semibold text-amber-400">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317 4.66-1.647 8-6.092 8-11.317 0-.681-.056-1.351-.166-2A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm-1-3a1 1 0 001-1V7a1 1 0 10-2 0v3a1 1 0 001 1z" clipRule="evenodd" />
                </svg>
                Compliance First
              </span>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Built for responsible workflow management.
              </h2>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                RepostOps is designed to help users organize content operations and internal workflows. Users are required to follow all platform rules, avoid spam, and use the product only for legitimate productivity purposes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-zinc-300">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>No fake engagement</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>No traffic selling</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>No spam workflows</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>No platform manipulation</span>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <svg className="h-4 w-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Users must follow third-party platform rules</span>
                </div>
              </div>
            </div>
            
            {/* Background design accents */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-0"></div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 border-t border-zinc-900 bg-zinc-900/10 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Pricing Plans</span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Flexible plans for any operations size.
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Start setting up your workspaces and task lists. All transactions are securely handled.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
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
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Chrome extension access
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    1 to 3 X accounts allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Single device allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Basic task queue
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Activity tracking
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Everything in Starter
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    3 to 5 accounts allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Single device
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Multiple workspace support
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Advanced task status
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Everything in Pro
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Unlimited accounts allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    On 3 devices allowed
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Team workflow management
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Client organization
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-t border-zinc-900 bg-zinc-950 scroll-mt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Common Questions</span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-1 divide-y divide-zinc-800 border-t border-zinc-800">
            <FaqItem
              question="What is RepostOps?"
              answer="RepostOps is a professional workflow dashboard and browser extension designed to help content creators, marketing agencies, and social media teams organize, plan, and keep track of their shared repost tasks and schedules."
            />
            <FaqItem
              question="Is RepostOps a bot?"
              answer="No. RepostOps is a workflow organization tool for managing repost-related tasks and activity. It is not designed for fake engagement, spam, or platform manipulation. Users perform all interactions manually; the extension simply acts as a helper to capture details and track team progress."
            />
            <FaqItem
              question="Is RepostOps affiliated with X/Twitter?"
              answer="No. RepostOps is an independent product and is not affiliated with, authorized, or endorsed by X/Twitter or any third-party social media platform."
            />
            <FaqItem
              question="Who is RepostOps for?"
              answer="It is built for creators running multiple profiles, digital marketing agencies managing clients, and social media managers who need a collaborative system to handle repost lists and verify workflow status."
            />
            <FaqItem
              question="How does billing work?"
              answer="All subscriptions are managed securely via our verified payment processors. You can choose monthly billing and upgrade or downgrade whenever your needs change."
            />
            <FaqItem
              question="Can I cancel anytime?"
              answer="Yes, you can cancel your subscription at any time directly through your dashboard settings. You will retain access to your plan until the end of your billing cycle."
            />
            <FaqItem
              question="Do users need to follow platform rules?"
              answer="Absolutely. We advocate for responsible use. Users are required to adhere to all terms of service of third-party platforms. RepostOps is designed for internal team coordination, not for spamming or violating platform policies."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
