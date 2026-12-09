import { memo } from "react";
import GlassSelect, { type GlassSelectOption } from "./GlassSelect";
import { StatusIcon } from "./StatusBadge";
import { COLUMNS, type Status, type Todo } from "./todo-types";
import SubtaskList from "./SubtaskList";
import TodoMeta from "./TodoMeta";

const STATUS_OPTIONS: GlassSelectOption<Status>[] = COLUMNS.map((c) => ({
  value: c.key,
  label: c.label,
  icon: <StatusIcon status={c.key} className="h-3.5 w-3.5" />,
}));

export default memo(function TodoChecklist({
  todos,
  onToggle,
  onEdit,
  onDelete,
  onStatusChange,
  expandedId,
  onExpand,
  onSubtaskAdd,
  onSubtaskToggle,
  onSubtaskDelete,
}: {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
  expandedId: string | null;
  onExpand: (id: string) => void;
  onSubtaskAdd: (todoId: string, text: string) => void;
  onSubtaskToggle: (todoId: string, subtaskId: string) => void;
  onSubtaskDelete: (todoId: string, subtaskId: string) => void;
}) {
  return (
    <ul className="w-full space-y-2.5 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-1">
      {todos.map((todo) => {
        const expanded = expandedId === todo.id;
        return (
          <li
            key={todo.id}
            className="cv-auto item-in glass-card rounded-2xl px-4 py-3.5 transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5"
          >
            <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
              <label className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:bg-slate-900/6 [@media(pointer:coarse)]:h-10 [@media(pointer:coarse)]:w-10 dark:hover:bg-white/10">
                <input
                  type="checkbox"
                  checked={todo.status === "done"}
                  onChange={() => onToggle(todo.id)}
                  aria-label={
                    todo.status === "done" ? "Tandai belum selesai" : "Tandai selesai"
                  }
                  className="h-4.5 w-4.5 cursor-pointer rounded accent-sky-500 transition dark:accent-sky-400"
                />
              </label>
              <span
                onDoubleClick={() => onEdit(todo)}
                title="Klik dua kali untuk edit"
                className={`flex-1 cursor-pointer text-sm font-medium select-none transition ${
                  todo.status === "done"
                    ? "text-slate-500 line-through dark:text-slate-400/70"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {todo.text}
                <TodoMeta todo={todo} />
              </span>
              <GlassSelect
                size="sm"
                value={todo.status}
                options={STATUS_OPTIONS}
                onChange={(next) => onStatusChange(todo.id, next)}
                ariaLabel="Ubah status"
                className="min-w-[148px] shrink-0"
              />
              <button
                type="button"
                onClick={() => onExpand(todo.id)}
                aria-label={expanded ? "Tutup subtugas" : "Buka subtugas"}
                aria-expanded={expanded}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900/6 text-slate-600 transition hover:bg-slate-900/12 hover:text-slate-950 [@media(pointer:coarse)]:h-10 [@media(pointer:coarse)]:w-10 dark:bg-white/12 dark:text-white dark:hover:bg-white/22 dark:hover:text-white"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                  className={`h-4 w-4 transition ${expanded ? "rotate-90" : ""}`}
                >
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onEdit(todo)}
                aria-label="Edit tugas"
                className="min-h-8 shrink-0 rounded-full bg-slate-900/6 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-900/12 hover:text-slate-950 [@media(pointer:coarse)]:min-h-10 dark:bg-white/12 dark:text-white dark:hover:bg-white/22 dark:hover:text-white"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(todo.id)}
                aria-label="Hapus tugas"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900/6 text-slate-600 transition hover:bg-rose-500/15 hover:text-rose-700 [@media(pointer:coarse)]:h-10 [@media(pointer:coarse)]:w-10 dark:bg-white/12 dark:text-white dark:hover:bg-rose-500/25 dark:hover:text-rose-100"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                  <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                </svg>
              </button>
            </div>
            {expanded && (
              <SubtaskList
                todo={todo}
                onAddSubtask={onSubtaskAdd}
                onToggleSubtask={onSubtaskToggle}
                onDeleteSubtask={onSubtaskDelete}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
});
