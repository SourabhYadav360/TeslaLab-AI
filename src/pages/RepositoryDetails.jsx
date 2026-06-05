import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import API from "../api/axios";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";
import { formatDate, repoName } from "../utils/format";

const RepositoryDetails = () => {
  const { id } = useParams();
  const [repository, setRepository] = useState(null);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const toast = useToast();

  const loadDetails = useCallback(async () => {
    try {
      const [repoResponse, scansResponse] = await Promise.all([
        API.get(`/repos/${id}`),
        API.get(`/repos/${id}/scans`)
      ]);
      setRepository(repoResponse.data.repository);
      setScans(scansResponse.data.scans || []);
    } catch (error) {
      toast.error(getApiError(error, "Could not load repository"));
    } finally {
      setLoading(false);
    }
  }, [id, toast]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadDetails();
  }, [loadDetails]);

  const triggerScan = async () => {
    setScanning(true);

    try {
      await API.post("/repos/ai-scan", { repoUrl: repository.repoUrl });
      toast.success("Scan completed");
      await loadDetails();
    } catch (error) {
      toast.error(getApiError(error, "Scan failed"));
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Repository"
        title={loading ? "Repository details" : repoName(repository?.repoUrl)}
        actions={
          <Link
            to="/repositories"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            Back
          </Link>
        }
      />

      {repository ? (
        <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">{repository.repoUrl}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <StatusBadge status={repository.status} />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{repository.framework || "Unknown framework"}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">Connected {formatDate(repository.createdAt)}</span>
              </div>
            </div>
            <button
              disabled={scanning}
              type="button"
              onClick={triggerScan}
              className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-500 disabled:opacity-70"
            >
              {scanning ? "Scanning..." : "Trigger repository scan"}
            </button>
          </div>
        </section>
      ) : null}

      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Scan results</h2>
        </div>
        <div className="space-y-4 p-5">
          {loading ? (
            [0, 1].map((item) => <div key={item} className="h-32 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-900" />)
          ) : scans.length ? (
            scans.map((scan) => (
              <article key={scan.id} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">Scan #{scan.id}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{formatDate(scan.createdAt)}</p>
                  </div>
                  <StatusBadge status={scan.status} />
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Framework detected</p>
                    <p className="mt-2 text-lg font-bold text-slate-950 dark:text-white">{scan.result?.framework || repository?.framework || "Unknown"}</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Dependencies</p>
                    <p className="mt-2 text-lg font-bold text-slate-950 dark:text-white">{scan.result?.totalPackages ?? Object.keys(scan.result?.packages || {}).length}</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Status</p>
                    <p className="mt-2 text-lg font-bold text-slate-950 dark:text-white">{scan.status}</p>
                  </div>
                </div>
                <pre className="mt-4 max-h-72 overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">
                  {JSON.stringify(scan.result || {}, null, 2)}
                </pre>
              </article>
            ))
          ) : (
            <EmptyState
              title="No scans found"
              description="Trigger a scan from this repository to generate results."
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default RepositoryDetails;
