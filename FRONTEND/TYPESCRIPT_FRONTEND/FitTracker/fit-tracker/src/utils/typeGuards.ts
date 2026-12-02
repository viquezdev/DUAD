import type { Exercise } from "../types/exercise";
import type { CardioExercise } from "../types/cardioExercise";
import type { FlexibilityExercise } from "../types/flexibilityExercise";
import type { StrengthExercise } from "../types/strengthExercise";

export function isCardioExercise(
  exercise: Exercise,
): exercise is CardioExercise {
  return "distance" in exercise;
}

export function isFlexibilityExercise(
  exercise: Exercise,
): exercise is FlexibilityExercise {
  return "poses" in exercise;
}

export function isStrengthExercise(
  exercise: Exercise,
): exercise is StrengthExercise {
  return "reps" in exercise;
}
