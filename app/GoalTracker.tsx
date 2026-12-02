import type { Puzzle } from "../core/mod.ts";
import { isGoal } from "../core/puzzle.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  let filledGoals = 0;
  puzzle.crates.forEach((crate) => {
    if (isGoal(puzzle.layout, crate)) {
      filledGoals += 1;
    }
  });
  return filledGoals;
}
