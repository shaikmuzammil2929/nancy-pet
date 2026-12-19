"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin/dashboard";
  const urlError = searchParams.get("error");

  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(
    urlError === "unauthorized"
      ? "Access denied. Your account is not registered as an active administrator."
      : ""
  );
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInErr) {
        setError(signInErr.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setError("Authentication failed.");
        setLoading(false);
        return;
      }

      // Verify user exists in admin_profiles and is active
      const { data: profile, error: profErr } = await supabase
        .from("admin_profiles")
        .select("id, role, is_active")
        .eq("id", data.user.id)
        .eq("is_active", true)
        .maybeSingle();

      if (profErr || !profile) {
        await supabase.auth.signOut();
        setError(
          profErr
            ? `Admin verification error: ${profErr.message}`
            : "This account is not authorized as an administrator. Please add your UID to admin_profiles in Supabase."
        );
        setLoading(false);
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/admin/login`,
        }
      );

      if (resetErr) {
        setError(resetErr.message);
      } else {
        setMessage(
          "Password reset email sent. Check your inbox for the recovery link."
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F0E6] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#E5DEC9] rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex justify-center mb-3">
          <img
            src="/images/logo.png"
            alt="Nancy Pet Grooming"
            className="h-14 w-auto object-contain"
          />
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#8B6914]">
          <ShieldCheck className="w-4 h-4 text-[#1E4620]" />
          <span>Admin Portal</span>
        </div>

        <h1 className="font-serif-heading text-2xl font-extrabold text-center text-[#163018] mt-1">
          {mode === "login" ? "Administrator Sign In" : "Reset Password"}
        </h1>
        <p className="text-xs text-center text-[#4A554A] mt-1">
          {mode === "login"
            ? "Sign in with your authorized Supabase admin credentials."
            : "Enter your admin email to receive a password reset link."}
        </p>

        {error && (
          <div className="mt-4 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold p-3 rounded-xl">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="mt-4 flex items-start gap-2 bg-[#E9F3E6] border border-[#C6DFBF] text-[#1E4620] text-xs font-semibold p-3 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#4A554A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@nancypetgrooming.in"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-sm focus:outline-none focus:border-[#1E4620]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#4A554A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-sm focus:outline-none focus:border-[#1E4620]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A554A] hover:text-[#1E4620] cursor-pointer p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setError("");
                  setMessage("");
                }}
                className="text-xs font-bold text-[#8B6914] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1E4620] hover:bg-[#163618] disabled:opacity-60 text-white font-bold py-3 rounded-full text-sm shadow-md cursor-pointer transition"
            >
              {loading ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleForgotPassword} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#4A554A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@nancypetgrooming.in"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#B88B28] hover:bg-[#9E751E] disabled:opacity-60 text-white font-bold py-3 rounded-full text-sm shadow-md cursor-pointer"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <button
              type="button"
              onClick={() => setMode("login")}
              className="w-full text-xs font-bold text-[#1E4620] hover:underline cursor-pointer"
            >
              Back to Sign In
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-[#F0EAE0] text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A554A] hover:text-[#1E4620]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Nancy Pet Grooming Website
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F0E6] flex items-center justify-center text-sm font-bold text-[#1E4620]">
          Loading Admin Login...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
