"use client";

import { useMemo, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface GoalFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (payload: { title: string; description: string; dueDate: string }) => void;
}

export function GoalFormModal({ open, onClose, onSave }: GoalFormModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => title.trim().length > 0 && dueDate.trim().length > 0, [title, dueDate]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !dueDate.trim()) {
      setError("A title and due date are required.");
      return;
    }

    setError("");
    onSave({ title, description, dueDate });
    setTitle("");
    setDescription("");
    setDueDate("");
    onClose();
  }

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4">
      <Card className="w-full max-w-lg space-y-6 border border-slate-200 bg-white/95 p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)] backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">New goal</p>
            <h2 className="text-2xl font-semibold text-slate-950">Add a goal</h2>
          </div>
          <button
            className="rounded-full px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-100"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700" htmlFor="goal-title">
              Goal title
            </label>
            <input
              id="goal-title"
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="What do you want to accomplish?"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700" htmlFor="goal-description">
              Description
            </label>
            <textarea
              id="goal-description"
              className="min-h-[108px] w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Optional details to stay focused."
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700" htmlFor="goal-due-date">
              Due date
            </label>
            <input
              id="goal-due-date"
              type="date"
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </div>

          {error ? <p className="text-sm text-rose-600">{error}</p> : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!canSubmit}>
              Save goal
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
