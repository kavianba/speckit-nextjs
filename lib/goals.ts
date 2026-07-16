import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { getLocalStorage, setLocalStorage } from "./storage";
import type { Goal, NewGoalPayload } from "../types/goal";

const STORAGE_KEY = "doit-goals";

function getDefaultGoals(): Goal[] {
  return [
    {
      id: "goal-1",
      title: "Launch the goal board",
      description: "Build the active and completed goal sections so users can track progress at a glance.",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 4).toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
      completed: false,
    },
    {
      id: "goal-2",
      title: "Highlight urgent deadlines",
      description: "Make goals due soon stand out so users know what to prioritize first.",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
      completed: false,
    },
  ];
}

export function loadGoals(): Goal[] {
  return getLocalStorage<Goal[]>(STORAGE_KEY, getDefaultGoals());
}

export function saveGoals(goals: Goal[]): Goal[] {
  setLocalStorage(STORAGE_KEY, goals);
  return goals;
}

export function createGoal(payload: NewGoalPayload): Goal {
  return {
    id: `goal-${Date.now()}`,
    title: payload.title.trim(),
    description: payload.description.trim(),
    dueDate: payload.dueDate,
    createdAt: new Date().toISOString(),
    completed: false,
  };
}

export function addGoal(goals: Goal[], payload: NewGoalPayload): Goal[] {
  const nextGoals = [...goals, createGoal(payload)];
  saveGoals(nextGoals);
  return nextGoals;
}

export function completeGoal(goals: Goal[], id: string): Goal[] {
  const now = new Date().toISOString();
  const nextGoals = goals.map((goal) =>
    goal.id === id
      ? {
          ...goal,
          completed: true,
          completedAt: now,
        }
      : goal
  );
  saveGoals(nextGoals);
  return nextGoals;
}

export function deleteGoal(goals: Goal[], id: string): Goal[] {
  const nextGoals = goals.filter((goal) => goal.id !== id);
  saveGoals(nextGoals);
  return nextGoals;
}

export function reorderGoal(
  goals: Goal[],
  draggedGoalId: string,
  targetGoalId: string,
  placement: "before" | "after"
): Goal[] {
  if (!draggedGoalId || !targetGoalId || draggedGoalId === targetGoalId) {
    return goals;
  }

  const activeGoals = goals.filter((goal) => !goal.completed);
  const completedGoals = goals.filter((goal) => goal.completed);

  const sourceIndex = activeGoals.findIndex((goal) => goal.id === draggedGoalId);
  const targetIndex = activeGoals.findIndex((goal) => goal.id === targetGoalId);

  if (sourceIndex === -1 || targetIndex === -1) {
    return goals;
  }

  const nextActiveGoals = [...activeGoals];
  const [movedGoal] = nextActiveGoals.splice(sourceIndex, 1);
  const remainingTargetIndex = nextActiveGoals.findIndex((goal) => goal.id === targetGoalId);

  if (remainingTargetIndex === -1) {
    return goals;
  }

  const insertIndex = placement === "before" ? remainingTargetIndex : remainingTargetIndex + 1;
  const safeIndex = Math.max(0, Math.min(insertIndex, nextActiveGoals.length));
  nextActiveGoals.splice(safeIndex, 0, movedGoal);

  const nextGoals = [...nextActiveGoals, ...completedGoals];
  saveGoals(nextGoals);
  return nextGoals;
}

export function getDaysLeft(dueDate: string): number {
  return differenceInCalendarDays(parseISO(dueDate), new Date());
}

export function isUrgent(dueDate: string): boolean {
  return getDaysLeft(dueDate) <= 3;
}

export function formatDueDate(dueDate: string): string {
  return format(parseISO(dueDate), "MMM d, yyyy");
}
