import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";
import { formatDate, repoName } from "../utils/format";

const statCards = [
  ["Total Repositories", "totalRepos"],
  ["Total Scans", "totalScans"],
  ["Completed Scans", "completedScans"],
  ["Pending Scans", "pendingScans"]
];

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const toast = useToast();

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await API.get("/dashboard/stats");
        setStats(response.data);
      } catch (error) {
        toast.error(getApiError(error, "Could not load dashboard"));
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, [toast]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        actions={
          <Link
            to="/repositories"
            className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Connect repository
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(([label, key]) => (
          <div key={key} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              {loading ? "-" : stats?.[key] ?? 0}
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Latest Scan</h2>
          {loading ? (
            <div className="mt-5 h-24 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-900" />
          ) : stats?.latestScan ? (
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <StatusBadge status={stats.latestScan.status} />
                <span className="text-sm text-slate-500 dark:text-slate-400">{formatDate(stats.latestScan.createdAt)}</span>
              </div>
              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Result summary</p>
                <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap text-xs text-slate-600 dark:text-slate-300">
                  {JSON.stringify(stats.latestScan.result || {}, null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <EmptyState
              title="No scans yet"
              description="Trigger a repository scan to see your latest result here."
            />
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Recent Repositories</h2>
          <div className="mt-5 space-y-3">
            {loading ? (
              [0, 1, 2].map((item) => (
                <div key={item} className="h-16 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-900" />
              ))
            ) : stats?.recentRepos?.length ? (
              stats.recentRepos.map((repo) => (
                <Link
                  key={repo.id}
                  to={`/repositories/${repo.id}`}
                  className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50/40 dark:border-slate-800 dark:hover:border-teal-800 dark:hover:bg-teal-950/20 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-950 dark:text-white">{repoName(repo.repoUrl)}</p>
                    <p className="truncate text-sm text-slate-500 dark:text-slate-400">{repo.repoUrl}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500 dark:text-slate-400">{repo.framework || "Unknown"}</span>
                    <StatusBadge status={repo.status} />
                  </div>
                </Link>
              ))
            ) : (
              <EmptyState
                title="No repositories connected"
                description="Connect a GitHub repository to start scanning."
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
