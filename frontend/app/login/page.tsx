"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (loading) {
      return;
    }

    setError("");

    // =========================================================
    // NORMALIZE INPUT
    // =========================================================

    const normalizedEmail = email.trim().toLowerCase();

    // =========================================================
    // VALIDATION
    // =========================================================

    if (!normalizedEmail) {
      setError("Please enter your email.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      // =======================================================
      // NEXTAUTH CREDENTIALS LOGIN
      // =======================================================

      const result = await signIn("credentials", {
        email: normalizedEmail,
        password,
        redirect: false,
      });

      // =======================================================
      // NO RESULT
      // =======================================================

      if (!result) {
        setError(
          "Unable to sign in. Please try again."
        );
        return;
      }

      // =======================================================
      // AUTHENTICATION ERROR
      // =======================================================

      if (result.error) {
        setError(
          "Invalid email or password."
        );
        return;
      }

      // =======================================================
      // AUTHENTICATION SUCCESS
      // =======================================================

      router.replace("/dashboard/student");
      router.refresh();
    } catch (error) {
      console.error(
        "Login error:",
        error
      );

      setError(
        "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            IbrSkills Login
          </h1>

          <p className="mt-2 text-slate-500">
            Continue your learning journey
          </p>
        </div>

        {/* =====================================================
            LOGIN FORM
        ===================================================== */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* ===================================================
              EMAIL
          =================================================== */}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-medium text-slate-800"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              disabled={loading}
              placeholder="student@test.com"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-100"
            />
          </div>

          {/* ===================================================
              PASSWORD
          =================================================== */}

          <div>
            <label
              htmlFor="password"
              className="mb-2 block font-medium text-slate-800"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              disabled={loading}
              placeholder="********"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-100"
            />
          </div>

          {/* ===================================================
              ERROR MESSAGE
          =================================================== */}

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          {/* ===================================================
              SUBMIT BUTTON
          =================================================== */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Signing In..."
              : "Sign In"}
          </button>

        </form>
      </div>
    </main>
  );
}