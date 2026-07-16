"use client";

import type { Goal } from "../types/goal";
import { formatDueDate, getDaysLeft, isUrgent } from "../lib/goals";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";

interface GoalBoardProps {
  goals: Goal[];
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export function GoalBoard({ goals, onComplete, onDelete }: GoalBoardProps) {
  const activeGoals = goals.filter((goal) => !goal.completed);
  const completedGoals = goals.filter((goal) => goal.completed);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Active goals</p>
            <h2 className="text-2xl font-semibold text-slate-950">Today’s focus</h2>
          </div>
          <p className="text-sm text-slate-500">{activeGoals.length} active</p>
        </div>

        <div className="space-y-4">
          {activeGoals.length === 0 ? (
            <Card className="rounded-3xl border-dashed border-slate-300/70 text-slate-500">
              <p className="text-sm leading-6">No active goals yet. Add one to start tracking progress.</p>
            </Card>
          ) : (
            activeGoals.map((goal) => {
              const daysLeft = getDaysLeft(goal.dueDate);
              const urgent = isUrgent(goal.dueDate);

              console.log(`Goal: ${goal.title}, Days left: ${daysLeft}, Urgent: ${urgent}`);
              return (
                <Card
                  key={goal.id}
                  className={`space-y-4 border ${urgent ? "border-rose-200 bg-rose-50/70" : "border-slate-200 bg-white"}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-900">{goal.title}</p>
                      <p className="text-sm text-slate-600">{goal.description}</p>
                    </div>
                    <div className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                      {daysLeft >= 0 ? `${daysLeft}d left` : `Past due`}
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Due {formatDueDate(goal.dueDate)}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Checkbox
                        defaultChecked={false}
                        label="Mark complete"
                        onChange={() => onComplete(goal.id)}
                      />
                      <Button variant="ghost" onClick={() => onDelete(goal.id)}>
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Completed</p>
            <h2 className="text-2xl font-semibold text-slate-950">Done this week</h2>
          </div>
          <p className="text-sm text-slate-500">{completedGoals.length} done</p>
        </div>

        <div className="space-y-4">
          {completedGoals.length === 0 ? (
            <Card className="rounded-3xl border-dashed border-slate-300/70 text-slate-500">
              <p className="text-sm leading-6">No completed goals yet. Mark a goal complete to see progress here.</p>
            </Card>
          ) : (
            completedGoals.map((goal) => (
              <Card key={goal.id} className="border-slate-200 bg-slate-50">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-900 line-through">{goal.title}</p>
                  <p className="text-sm text-slate-600">{goal.description}</p>
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Completed</p>
              </Card>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
