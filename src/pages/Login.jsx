import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import API from "../api/axios";
import { SparkIcon } from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await login(form);
      toast.success("Welcome back");
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (error) {
      toast.error(getApiError(error, "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:p-8">
      <div className="mb-8 lg:hidden">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <SparkIcon className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold text-slate-950 dark:text-white">Teslalab AI</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Login</h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Access your AI agent workspace.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Password</span>
          <input
            required
            type="password"
            value={form.password}
            onChange={(event) => setForm((value) => ({ ...value, password: event.target.value }))}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </label>

        <div className="flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="font-semibold text-teal-700 hover:text-teal-600 dark:text-teal-300">
            Forgot password?
          </Link>
          <Link to="/verify-otp" className="font-semibold text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
            Verify OTP
          </Link>
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-70 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <button
          type="button"
          onClick={() => {
            localStorage.removeItem("teslalab_signed_out");
            window.location.href = `${API.defaults.baseURL}/auth/github`;
          }}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          Continue with GitHub
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        New here?{" "}
        <Link to="/register" className="font-semibold text-teal-700 dark:text-teal-300">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;
