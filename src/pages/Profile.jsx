import { useNavigate } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatDate } from "../utils/format";

const Profile = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleLogout = () => {
    logout();
    toast.info("Signed out on this device");
    navigate("/login", { replace: true });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Account" title="Profile" />

      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-teal-100 text-xl font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-200">
              {(user?.name || "U").slice(0, 1).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">{user?.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            </div>
          </div>
          <span className="w-fit rounded-md border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
            {user?.isPremium ? "Premium user" : "Free user"}
          </span>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
            <dt className="text-sm text-slate-500 dark:text-slate-400">User ID</dt>
            <dd className="mt-1 font-semibold text-slate-950 dark:text-white">{user?.id}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
            <dt className="text-sm text-slate-500 dark:text-slate-400">Email verified</dt>
            <dd className="mt-1 font-semibold text-slate-950 dark:text-white">{user?.isVerified ? "Yes" : "No"}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
            <dt className="text-sm text-slate-500 dark:text-slate-400">Joined</dt>
            <dd className="mt-1 font-semibold text-slate-950 dark:text-white">{formatDate(user?.createdAt)}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-8 rounded-lg border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-200 dark:hover:bg-red-950"
        >
          Logout
        </button>
      </section>
    </div>
  );
};

export default Profile;
