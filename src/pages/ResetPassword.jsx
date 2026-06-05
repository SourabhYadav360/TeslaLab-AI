import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import API from "../api/axios";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const initialEmail = useMemo(() => searchParams.get("email") || "", [searchParams]);
  const [form, setForm] = useState({ email: initialEmail, newPassword: "", otp: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await API.post("/auth/reset-password", form);
      toast.success("Password reset successful");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(getApiError(error, "Password reset failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:p-8">
      <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Reset password</h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Use the OTP from your email to set a new password.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">OTP</span>
          <input
            required
            inputMode="numeric"
            maxLength={6}
            value={form.otp}
            onChange={(event) => setForm((value) => ({ ...value, otp: event.target.value }))}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">New password</span>
          <input
            required
            minLength={6}
            type="password"
            value={form.newPassword}
            onChange={(event) => setForm((value) => ({ ...value, newPassword: event.target.value }))}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </label>
        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-70 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          {loading ? "Resetting..." : "Reset password"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        <Link to="/login" className="font-semibold text-teal-700 dark:text-teal-300">
          Back to login
        </Link>
      </p>
    </div>
  );
};

export default ResetPassword;
