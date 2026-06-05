const tones = {
  COMPLETED: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950 dark:text-emerald-200",
  PENDING: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950 dark:text-amber-200",
  SCANNING: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950 dark:text-sky-200"
};

const StatusBadge = ({ status = "PENDING" }) => (
  <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${tones[status] || tones.PENDING}`}>
    {status}
  </span>
);

export default StatusBadge;
