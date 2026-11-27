import { useState } from "react";
import { AlertCircle, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useHistory, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../store/auth.js";

export function LoginPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit({ email, password, rememberMe }) {
    setSubmitError("");
    try {
      await dispatch(login({ email: email.trim(), password }, rememberMe));
      const previousPage = location.state?.from;
      const destination =
        previousPage && previousPage !== "/login" ? previousPage : "/";
      history.replace(destination);
    } catch (error) {
      setSubmitError(error.message);
      toast.error(error.message);
    }
  }

  const inputClassName =
    "h-12 w-full rounded-md border border-slate-200 bg-white px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-400";

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">Login</h1>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">Login</span>
          </nav>
        </div>
      </section>

      <section className="flex w-full flex-1">
        <div className="mx-auto flex w-full max-w-md flex-col justify-center px-5 py-10 sm:px-8 sm:py-14">
          <form
            className="flex flex-col gap-6 rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-slate-800">Welcome back</h2>
              <p className="text-sm leading-6 text-slate-500">
                Enter your account details to continue.
              </p>
            </div>

            {submitError && (
              <div
                className="flex items-start gap-3 rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
                role="alert"
              >
                <AlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
                <p>{submitError}</p>
              </div>
            )}

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Email
              <input
                autoComplete="email"
                className={inputClassName}
                placeholder="you@example.com"
                type="email"
                {...register("email", {
                  required: "Email is required.",
                  validate: (value) =>
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
                    "Enter a valid email address.",
                })}
              />
              {errors.email?.message && (
                <span className="text-sm font-medium text-rose-600">
                  {errors.email.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Password
              <input
                autoComplete="current-password"
                className={inputClassName}
                type="password"
                {...register("password", { required: "Password is required." })}
              />
              {errors.password?.message && (
                <span className="text-sm font-medium text-rose-600">
                  {errors.password.message}
                </span>
              )}
            </label>

            <label className="flex items-center gap-3 text-sm text-slate-600">
              <input
                className="h-4 w-4 accent-sky-500"
                type="checkbox"
                {...register("rememberMe")}
              />
              Remember me
            </label>

            <button
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting && (
                <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
              )}
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>

            <p className="text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link className="font-bold text-sky-500 hover:text-slate-800" to="/signup">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
