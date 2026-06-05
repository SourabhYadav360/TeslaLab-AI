import { Link, Outlet } from "react-router-dom";

import { SparkIcon } from "../components/Icons";

const AuthLayout = () => (
  <main className="app-surface grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_1.05fr]">
    <section className="hidden min-h-screen border-r border-white/60 px-10 py-8 dark:border-white/10 lg:flex lg:flex-col">
      <Link to="/login" className="flex items-center gap-3 text-slate-950 dark:text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
          <SparkIcon className="h-5 w-5" />
        </span>
        <span className="text-lg font-bold">Teslalab AI</span>
      </Link>
      <div className="mt-auto max-w-xl pb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300">
          Agent operations
        </p>
        <h1 className="mt-5 text-5xl font-bold leading-tight tracking-normal text-slate-950 dark:text-white">
          Scan repositories, track AI findings, and manage premium access.
        </h1>
        <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
          A focused workspace for repository intelligence, scan history, and billing workflows powered by your existing backend.
        </p>
      </div>
    </section>
    <section className="flex min-h-screen items-center justify-center px-5 py-8">
      <Outlet />
    </section>
  </main>
);

export default AuthLayout;
