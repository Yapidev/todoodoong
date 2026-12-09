import type { Priority } from "./todo-types";

export const PRIORITY_STYLES: Record<Priority, string> = {
  low: "bg-sky-500/12 text-sky-700 dark:bg-sky-400/16 dark:text-sky-200",
  medium: "bg-amber-500/14 text-amber-800 dark:bg-amber-400/18 dark:text-amber-200",
  high: "bg-rose-500/14 text-rose-700 dark:bg-rose-400/18 dark:text-rose-200",
};

export function formatDue(dueDate: string): string {
  return new Date(`${dueDate}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
