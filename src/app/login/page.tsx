"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSuccess(true);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white flex-col justify-center px-6 py-12 lg:px-8 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none -z-0"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link href="/" className="flex justify-center items-center gap-2 group mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            RO
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            Repost<span className="text-indigo-500">Ops</span>
          </span>
        </Link>
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-white">
          Sign in to your workspace
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl px-6 py-8 shadow-2xl backdrop-blur-xl">
          {success ? (
            <div className="space-y-4 text-center py-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-bold text-xl">
                ✓
              </div>
              <h3 className="text-lg font-bold text-white">Check your email</h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                We sent a temporary magic sign-in link to <span className="text-zinc-200 font-medium">{email}</span>. Click the link to securely access your workspace.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 transition-all active:scale-98"
                >
                  Send Magic Link
                </button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-zinc-850"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-zinc-950 px-2 text-zinc-500 font-medium">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => alert("Google SSO Integration Mocked")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 transition-all"
                >
                  Google
                </button>
                <button
                  onClick={() => alert("Chrome Extension credential connection flow.")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 transition-all"
                >
                  Extension Key
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-zinc-500">
          Not registered yet? Subscribing to any plan creates your workspace automatically.{" "}
          <Link href="/#pricing" className="font-semibold text-indigo-400 hover:text-indigo-300 hover:underline">
            View pricing.
          </Link>
        </p>

        <div className="mt-4 text-center">
          <Link href="/" className="text-xs text-zinc-600 hover:text-zinc-400 flex items-center justify-center gap-1">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
