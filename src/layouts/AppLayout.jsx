import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  CardIcon,
  CloseIcon,
  GridIcon,
  LogoutIcon,
  MenuIcon,
  MoonIcon,
  RepoIcon,
  ScanIcon,
  SparkIcon,
  SunIcon,
  UserIcon
} from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const navItems = [
  { icon: GridIcon, label: "Dashboard", to: "/dashboard" },
  { icon: RepoIcon, label: "Repositories", to: "/repositories" },
  { icon: ScanIcon, label: "Scans", to: "/scans" },
  { icon: CardIcon, label: "Billing", to: "/billing" },
  { icon: UserIcon, label: "Profile", to: "/profile" }
];

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") !== "light");
  const { logout, user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleLogout = () => {
    logout();
    toast.info("Signed out on this device");
    navigate("/login", { replace: true });
  };

  const sidebar = (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <NavLink to="/dashboard" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <SparkIcon className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold text-slate-950 dark:text-white">Teslalab AI</span>
        </NavLink>
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 lg:hidden"
        >
          <CloseIcon />
        </button>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => [
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition",
                isActive
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
              ].join(" ")}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 dark:text-slate-300 dark:hover:bg-red-950 dark:hover:text-red-200"
      >
        <LogoutIcon className="h-5 w-5" />
        Logout
      </button>
    </aside>
  );

  return (
    <div className="app-surface min-h-screen">
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block">{sidebar}</div>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-slate-950/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative h-full">{sidebar}</div>
        </div>
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 lg:hidden"
            >
              <MenuIcon />
            </button>

            <div className="ml-auto flex items-center gap-3">
              <button
                type="button"
                aria-label="Toggle dark mode"
                onClick={() => setDark((value) => !value)}
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </button>
              {user?.isPremium ? (
                <span className="hidden rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:border-amber-900/70 dark:bg-amber-950 dark:text-amber-200 sm:inline-flex">
                  Premium
                </span>
              ) : null}
              <div className="min-w-0 text-right">
                <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">{user?.name || "User"}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
