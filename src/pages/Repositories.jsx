import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";
import { formatDate, repoName } from "../utils/format";

const Repositories = () => {
  const [repoUrl, setRepoUrl] = useState("");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [scanningId, setScanningId] = useState(null);
  const toast = useToast();

  const loadRepos = useCallback(async () => {
    try {
      const response = await API.get("/repos/my-repos");
      setRepos(response.data.repositories || []);
    } catch (error) {
      toast.error(getApiError(error, "Could not load repositories"));
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadRepos();
  }, [loadRepos]);

  const connectRepo = async (event) => {
    event.preventDefault();
    setConnecting(true);

    try {
      await API.post("/repos/connect", { repoUrl });
      toast.success("Repository connected");
      setRepoUrl("");
      await loadRepos();
    } catch (error) {
      toast.error(getApiError(error, "Could not connect repository"));
    } finally {
      setConnecting(false);
    }
  };

  const scanRepo = async (repo) => {
    setScanningId(repo.id);

    try {
      await API.post("/repos/ai-scan", { repoUrl: repo.repoUrl });
      toast.success("Scan completed");
      await loadRepos();
    } catch (error) {
      toast.error(getApiError(error, "Scan failed"));
    } finally {
      setScanningId(null);
    }
  };

  const deleteRepo = async (repoId) => {
    try {
      await API.delete(`/repos/${repoId}`);
      toast.success("Repository deleted");
      await loadRepos();
    } catch (error) {
      toast.error(getApiError(error, "Delete failed"));
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Repository control" title="Repositories" />

      <form onSubmit={connectRepo} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">GitHub repository URL</span>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              required
              type="url"
              placeholder="https://github.com/org/repository"
              value={repoUrl}
              onChange={(event) => setRepoUrl(event.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
            <button
              disabled={connecting}
              type="submit"
              className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-70 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              {connecting ? "Connecting..." : "Connect GitHub repository"}
            </button>
          </div>
        </label>
      </form>

      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Repository list</h2>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {loading ? (
            [0, 1, 2].map((item) => <div key={item} className="m-5 h-20 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-900" />)
          ) : repos.length ? (
            repos.map((repo) => (
              <div key={repo.id} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
                <Link to={`/repositories/${repo.id}`} className="min-w-0">
                  <p className="truncate text-base font-semibold text-slate-950 hover:text-teal-700 dark:text-white dark:hover:text-teal-300">
                    {repoName(repo.repoUrl)}
                  </p>
                  <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">{repo.repoUrl}</p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Connected {formatDate(repo.createdAt)}</p>
                </Link>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">{repo.framework || "Unknown"}</span>
                  <StatusBadge status={repo.status} />
                  <button
                    type="button"
                    disabled={scanningId === repo.id}
                    onClick={() => scanRepo(repo)}
                    className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500 disabled:opacity-70"
                  >
                    {scanningId === repo.id ? "Scanning..." : "Trigger scan"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRepo(repo.id)}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-200 dark:hover:bg-red-950"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-5">
              <EmptyState
                title="No repositories yet"
                description="Paste a GitHub repository URL above to connect it."
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Repositories;
