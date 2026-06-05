import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";
import { formatDate, repoName } from "../utils/format";

const Scans = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const toast = useToast();

  useEffect(() => {
    const loadScans = async () => {
      try {
        const reposResponse = await API.get("/repos/my-repos");
        const repositories = reposResponse.data.repositories || [];

        const scanResponses = await Promise.all(
          repositories.map(async (repository) => {
            const response = await API.get(`/repos/${repository.id}/scans`);
            return (response.data.scans || []).map((scan) => ({
              ...scan,
              repository
            }));
          })
        );

        setItems(scanResponses.flat().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } catch (error) {
        toast.error(getApiError(error, "Could not load scans"));
      } finally {
        setLoading(false);
      }
    };

    loadScans();
  }, [toast]);

  const completed = useMemo(() => items.filter((scan) => scan.status === "COMPLETED").length, [items]);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="History" title="Scans" />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total scans</p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{loading ? "-" : items.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm text-slate-500 dark:text-slate-400">Completed</p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{loading ? "-" : completed}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm text-slate-500 dark:text-slate-400">Pending or scanning</p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{loading ? "-" : items.length - completed}</p>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Scan history</h2>
        </div>
        <div className="space-y-4 p-5">
          {loading ? (
            [0, 1, 2].map((item) => <div key={item} className="h-36 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-900" />)
          ) : items.length ? (
            items.map((scan) => (
              <article key={scan.id} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <Link
                      to={`/repositories/${scan.repository.id}`}
                      className="truncate font-semibold text-slate-950 hover:text-teal-700 dark:text-white dark:hover:text-teal-300"
                    >
                      {repoName(scan.repository.repoUrl)}
                    </Link>
                    <p className="truncate text-sm text-slate-500 dark:text-slate-400">{scan.repository.repoUrl}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{formatDate(scan.createdAt)}</p>
                  </div>
                  <StatusBadge status={scan.status} />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Framework detected</p>
                    <p className="mt-1 font-bold text-slate-950 dark:text-white">{scan.result?.framework || scan.repository.framework || "Unknown"}</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Dependency information</p>
                    <p className="mt-1 font-bold text-slate-950 dark:text-white">{scan.result?.totalPackages ?? Object.keys(scan.result?.packages || {}).length} packages</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Scan status</p>
                    <p className="mt-1 font-bold text-slate-950 dark:text-white">{scan.status}</p>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <EmptyState
              title="No scan history"
              description="Connect and scan a repository to populate scan history."
              action={
                <Link
                  to="/repositories"
                  className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  Go to repositories
                </Link>
              }
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default Scans;
