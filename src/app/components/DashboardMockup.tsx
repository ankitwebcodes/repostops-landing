"use client";

import { useState } from "react";

export default function DashboardMockup() {
  const [activeTab, setActiveTab] = useState("queue");

  const mockTasks = [
    {
      id: "T-892",
      title: "Launch Thread Reposting (Q2 Update)",
      account: "@design_lead",
      status: "Active",
      date: "Today, 10:15 AM",
      category: "Product Launch",
    },
    {
      id: "T-891",
      title: "Marketing Campaign Thread Repost",
      account: "@marketing_repost",
      status: "In Review",
      date: "Today, 09:30 AM",
      category: "Growth",
    },
    {
      id: "T-890",
      title: "Developer API Integration Guide",
      account: "@dev_ops_team",
      status: "Completed",
      date: "Yesterday",
      category: "Tech Docs",
    },
    {
      id: "T-889",
      title: "Weekly Newsletter Broadcast Share",
      account: "@newsletter_hub",
      status: "Completed",
      date: "Jun 30, 2026",
      category: "Newsletter",
    },
  ];

  const mockAccounts = [
    { name: "@design_lead", type: "Creator Profile", status: "Active" },
    { name: "@marketing_repost", type: "Brand Account", status: "Active" },
    { name: "@dev_ops_team", type: "Technical Hub", status: "Active" },
  ];

  return (
    <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/70 p-1 backdrop-blur-xl shadow-2xl shadow-indigo-500/5 glow-card">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900 bg-zinc-950/90 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-zinc-800"></div>
          <div className="h-3 w-3 rounded-full bg-zinc-800"></div>
          <div className="h-3 w-3 rounded-full bg-zinc-800"></div>
          <span className="ml-2 text-xs text-zinc-500 font-mono">dashboard.repostops.xyz</span>
        </div>
        
        {/* Chrome Extension Status */}
        <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Extension connected
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 min-h-[360px] text-zinc-300">
        
        {/* Sidebar */}
        <div className="border-r border-zinc-900 p-4 space-y-6 md:col-span-1 bg-zinc-950/40">
          <div>
            <div className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500 mb-2">Workspace</div>
            <div className="flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white font-medium">
              <div className="h-5 w-5 rounded bg-indigo-600 flex items-center justify-center text-[11px]">C</div>
              <span>Acme Agency</span>
              <svg className="ml-auto h-4 w-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab("queue")}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                activeTab === "queue" ? "bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500" : "hover:bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Task Queue
            </button>
            <button
              onClick={() => setActiveTab("accounts")}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                activeTab === "accounts" ? "bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500" : "hover:bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Connected Accounts
            </button>
          </nav>

          <div className="pt-4 border-t border-zinc-900">
            <div className="rounded-lg bg-zinc-900/60 p-3 border border-zinc-800">
              <div className="text-[10px] text-zinc-400 font-semibold mb-1">Plan Status</div>
              <div className="text-xs text-white font-bold flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
                Pro Workspace
              </div>
              <p className="text-[10px] text-zinc-500 mt-1">Renews in 18 days</p>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="md:col-span-3 p-6 space-y-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-3">
              <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">Pending Tasks</span>
              <span className="text-xl font-bold text-white">4</span>
            </div>
            <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-3">
              <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">Completed Tasks</span>
              <span className="text-xl font-bold text-white">128</span>
            </div>
            <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-3">
              <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">Activity Status</span>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span> Operational
              </span>
            </div>
          </div>

          {/* Tab Content: Task Queue */}
          {activeTab === "queue" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Active Repost Tasks</h4>
                <span className="text-xs text-zinc-500">Showing 4 items</span>
              </div>
              
              <div className="space-y-2">
                {mockTasks.map((task) => (
                  <div key={task.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border border-zinc-900 bg-zinc-900/30 hover:border-zinc-800 transition-all gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-500">{task.id}</span>
                        <span className="text-xs font-semibold text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded">{task.category}</span>
                      </div>
                      <p className="text-sm font-medium text-white">{task.title}</p>
                      <p className="text-xs text-zinc-500">Target Account: <span className="text-zinc-400 font-medium">{task.account}</span></p>
                    </div>
                    
                    <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-0 border-zinc-900 pt-2 sm:pt-0">
                      <span className="text-[10px] text-zinc-500">{task.date}</span>
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5 ${
                        task.status === "Active" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" :
                        task.status === "In Review" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab Content: Connected Accounts */}
          {activeTab === "accounts" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Linked Creator Profiles</h4>
                <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">Link New Account</button>
              </div>

              <div className="divide-y divide-zinc-900 border border-zinc-900 rounded-xl overflow-hidden bg-zinc-900/10">
                {mockAccounts.map((account) => (
                  <div key={account.name} className="flex items-center justify-between p-3.5">
                    <div>
                      <div className="text-sm font-semibold text-white">{account.name}</div>
                      <div className="text-xs text-zinc-500">{account.type}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                      <span className="text-xs text-zinc-400">{account.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
