import { useMemo, useState } from "react";
import { Pencil, Plus, StickyNote, Trash2, X } from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import { EmptyState } from "@/components/EmptyState";
import type { Note } from "@/lib/types";

const TAGS: Note["tag"][] = ["Pattern", "Tip", "Revision"];

const TAG_STYLES: Record<Note["tag"], string> = {
  Pattern:
    "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300",
  Tip: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300",
  Revision:
    "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-300",
};

export function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useAppStore();
  const [filter, setFilter] = useState<Note["tag"] | "All">("All");
  const [editing, setEditing] = useState<Note | null>(null);
  const [draft, setDraft] = useState<Omit<Note, "id" | "createdAt">>({
    title: "",
    body: "",
    tag: "Pattern",
  });

  const filtered = useMemo(() => {
    const list = filter === "All" ? notes : notes.filter((n) => n.tag === filter);
    return [...list].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [notes, filter]);

  const startEdit = (n: Note) => {
    setEditing(n);
    setDraft({ title: n.title, body: n.body, tag: n.tag });
  };
  const cancel = () => {
    setEditing(null);
    setDraft({ title: "", body: "", tag: "Pattern" });
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    if (editing) updateNote(editing.id, draft);
    else addNote(draft);
    cancel();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", ...TAGS] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`badge ${
                filter === t
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                  : "border-border bg-card text-muted hover:text-neutral-900 dark:border-border-dark dark:bg-card-dark dark:text-muted-dark dark:hover:text-neutral-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={StickyNote}
            title="No notes yet"
            description="Capture patterns, interview tips and revision notes here."
          />
        ) : (
          filtered.map((n) => (
            <div key={n.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">{n.title}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`badge ${TAG_STYLES[n.tag]}`}>{n.tag}</span>
                    <span className="text-[11px] text-muted dark:text-muted-dark">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(n)}
                    className="btn-ghost h-8 w-8 p-0"
                    aria-label="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("Delete this note?")) deleteNote(n.id);
                    }}
                    className="btn-ghost h-8 w-8 p-0 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              {n.body && (
                <p className="mt-3 whitespace-pre-wrap text-sm text-neutral-700 dark:text-neutral-300">
                  {n.body}
                </p>
              )}
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={submit}
        className="card sticky top-20 flex h-fit flex-col gap-3 p-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">
            {editing ? "Edit note" : "New note"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={cancel}
              className="btn-ghost h-8 w-8 p-0"
              aria-label="Cancel edit"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="label">Title</span>
          <input
            type="text"
            className="input"
            placeholder="Sliding window template"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            required
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="label">Tag</span>
          <select
            className="input"
            value={draft.tag}
            onChange={(e) =>
              setDraft({ ...draft, tag: e.target.value as Note["tag"] })
            }
          >
            {TAGS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="label">Body</span>
          <textarea
            className="input min-h-[160px] resize-y"
            placeholder="Write your pattern, code snippet, or insight…"
            value={draft.body}
            onChange={(e) => setDraft({ ...draft, body: e.target.value })}
          />
        </label>

        <button type="submit" className="btn-primary">
          <Plus className="h-4 w-4" />
          {editing ? "Save changes" : "Add note"}
        </button>
      </form>
    </div>
  );
}
