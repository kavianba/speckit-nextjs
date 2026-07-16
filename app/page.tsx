"use client";

import { useEffect, useMemo, useState } from "react";
import type { Goal } from "../types/goal";
import { addGoal, completeGoal, deleteGoal, loadGoals, reorderGoal } from "../lib/goals";
import { Button } from "../components/ui/button";
import { GoalBoard } from "../components/goal-board";
import { GoalFormModal } from "../components/goal-form-modal";

export default function Home() {
  const [goals, setGoals] = useState<Goal[] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const saved = loadGoals();
    setGoals(saved);
  }, []);

  const activeCount = useMemo(() => goals?.filter((goal) => !goal.completed).length ?? 0, [goals]);

  function handleSaveGoal(payload: { title: string; description: string; dueDate: string }) {
    setGoals((current) => addGoal(current ?? [], payload));
  }

  function handleCompleteGoal(id: string) {
    setGoals((current) => completeGoal(current ?? [], id));
  }

  function handleDeleteGoal(id: string) {
    setGoals((current) => deleteGoal(current ?? [], id));
  }

  function handleReorderGoal(draggedGoalId: string, targetGoalId: string, placement: "before" | "after") {
    setGoals((current) => reorderGoal(current ?? [], draggedGoalId, targetGoalId, placement));
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_var(--color-primary-soft)_4rem,_transparent_28rem)] px-4 py-8 text-slate-950 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)] backdrop-blur-sm">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Goal tracker</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-950 sm:text-5xl">Stay focused on what matters.</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Add deadlines, track progress, and complete goals with urgency highlighting for the next three days.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end sm:flex-row sm:justify-end">
              <p className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                {activeCount} active goal{activeCount === 1 ? "" : "s"}
              </p>
              <Button onClick={() => setIsModalOpen(true)}>Add goal</Button>
            </div>
          </div>

          {goals === null ? (
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-12 text-center text-slate-500">
              Loading goals...
            </div>
          ) : (
            <GoalBoard
              goals={goals}
              onComplete={handleCompleteGoal}
              onDelete={handleDeleteGoal}
              onReorder={handleReorderGoal}
            />
          )}
        </section>
      </div>

      <GoalFormModal open={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveGoal} />
    </main>
  );
}
