"use client";

export default function Toast({
  message,
  onClose,
  action,
  variant = "success",
}: {
  message: string;
  onClose: () => void;
  action?: React.ReactNode;
  variant?: "success" | "error";
}) {
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className="toast-in glass-pill fixed right-4 top-4 z-40 flex w-full max-w-xs items-center gap-3 rounded-2xl px-4 py-3"
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
          isError
            ? "bg-rose-500/18 text-rose-700 dark:bg-rose-400/20 dark:text-rose-300"
            : "bg-emerald-500/18 text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300"
        }`}
      >
        {isError ? (
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
            <path
              fillRule="evenodd"
              d="M16.704 5.69a.75.75 0 0 1 .011 1.06l-7.301 7.5a.75.75 0 0 1-1.073.012L3.3 9.77a.75.75 0 1 1 1.06-1.06l4.36 4.42 6.983-7.16a.75.75 0 0 1 1.06-.02Z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </span>
      <span className="flex-1 text-sm font-medium text-slate-900 dark:text-white">
        {message}
      </span>
      {action}
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-900/8 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/15 dark:hover:text-white"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
        </svg>
      </button>
    </div>
  );
}
