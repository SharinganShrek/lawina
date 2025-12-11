"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Mode = "signin" | "signup";

export function AuthPanel() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const action =
      mode === "signin"
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({ email, password });

    const { error } = await action;

    if (error) {
      setMessage(error.message);
    } else {
      setMessage(
        mode === "signin"
          ? "Signed in. You can redirect users to their dashboard here."
          : "Account created. Check your email to confirm."
      );
    }
    setLoading(false);
  };

  return (
    <div className="glass card-border rounded-[22px] p-6 sm:p-8 text-parchment max-w-md w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="uppercase text-xs tracking-[0.35em] text-slate/80">
            Access
          </p>
          <h3 className="text-2xl font-semibold">La Wina Members</h3>
        </div>
        <div className="pill px-3 py-1 text-xs bg-white/10 border border-white/10">
          {mode === "signin" ? "Sign in" : "Create account"}
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm text-slate/90" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-parchment placeholder:text-slate/70 focus:outline-none focus:ring-2 focus:ring-champagne/60"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate/90" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-parchment placeholder:text-slate/70 focus:outline-none focus:ring-2 focus:ring-champagne/60"
            placeholder="••••••••"
          />
        </div>

        {message && (
          <p className="text-sm text-champagne/90 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full pill bg-gradient-to-r from-champagne/90 to-parchment text-deep font-semibold py-3 mt-2 hover:from-champagne hover:to-parchment transition duration-150 shadow-lg shadow-champagne/20 disabled:opacity-60"
        >
          {loading
            ? "Working..."
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>

      <div className="mt-4 flex justify-center text-sm text-slate/80">
        <button
          type="button"
          className="underline-offset-4 hover:underline"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        >
          {mode === "signin"
            ? "New here? Create an account"
            : "Have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}


