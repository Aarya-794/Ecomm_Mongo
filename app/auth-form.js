"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");

    if (isSignup && password !== formData.get("confirmPassword")) {
      setError("Your passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    const endpoint = isSignup ? "/api/auth/signup" : "/api/auth/login";
    const body = {
      email: formData.get("email"),
      password,
      ...(isSignup ? { name: formData.get("name") } : {}),
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to authenticate.");
      }

      router.replace("/");
      router.refresh();
    } catch (submitError) {
      setError(submitError.message || "Unable to authenticate. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-[75vh] bg-stone-100 px-5 py-10 text-stone-900 sm:px-8 sm:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden border border-stone-200 bg-white md:grid-cols-[0.85fr_1.15fr]">
        <section className="flex flex-col justify-between bg-emerald-950 p-7 text-white sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
              Aangan account
            </p>
            <h1 className="mt-5 max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
              {isSignup ? "Make room for good finds." : "Good to see you again."}
            </h1>
          </div>
          <p className="mt-12 max-w-xs text-sm leading-6 text-emerald-100">
            Keep your everyday finds and orders together, all in one place.
          </p>
        </section>

        <section className="p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-800">
            {isSignup ? "Create an account" : "Welcome back"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            {isSignup ? "Join Aangan" : "Sign in"}
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            {isSignup ? "A few details and you’re in." : "Pick up where you left off."}
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="block text-sm font-medium">
                Name
                <span className="relative mt-2 block">
                  <UserRound aria-hidden="true" size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    name="name"
                    autoComplete="name"
                    minLength={2}
                    maxLength={80}
                    required
                    className="w-full border border-stone-300 bg-white py-3 pl-10 pr-3 font-normal outline-none focus:border-emerald-800"
                  />
                </span>
              </label>
            )}
            <label className="block text-sm font-medium">
              Email address
              <span className="relative mt-2 block">
                <Mail aria-hidden="true" size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="w-full border border-stone-300 bg-white py-3 pl-10 pr-3 font-normal outline-none focus:border-emerald-800"
                />
              </span>
            </label>
            <label className="block text-sm font-medium">
              Password
              <span className="relative mt-2 block">
                <LockKeyhole aria-hidden="true" size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  name="password"
                  type="password"
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  minLength={8}
                  required
                  className="w-full border border-stone-300 bg-white py-3 pl-10 pr-3 font-normal outline-none focus:border-emerald-800"
                />
              </span>
            </label>
            {isSignup && (
              <label className="block text-sm font-medium">
                Confirm password
                <span className="relative mt-2 block">
                  <LockKeyhole aria-hidden="true" size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className="w-full border border-stone-300 bg-white py-3 pl-10 pr-3 font-normal outline-none focus:border-emerald-800"
                  />
                </span>
              </label>
            )}

            {error && (
              <p role="alert" className="border-l-2 border-red-700 pl-3 text-sm text-red-800">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 bg-emerald-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Please wait..." : isSignup ? "Create account" : "Sign in"}
              <ArrowRight aria-hidden="true" size={16} />
            </button>
          </form>

          <p className="mt-6 text-sm text-stone-600">
            {isSignup ? "Already have an account?" : "New to Aangan?"}{" "}
            <Link
              href={isSignup ? "/login" : "/signup"}
              className="font-semibold text-emerald-900 underline underline-offset-4"
            >
              {isSignup ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}