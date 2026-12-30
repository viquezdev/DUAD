import type { CaloriesPerMinute } from "./caloriesPerMinute";
import type { FlexibilityExercise } from "./flexibilityExercise";
import type { StrengthExercise } from "./strengthExercise";
import type { CardioExercise } from "./cardioExercise";
import type { ExerciseId } from "./exerciseId";
import type { ExerciseSource } from "./exerciseSource";

export interface BaseExercise {
  id: ExerciseId;
  name: string;
  duration: number;
  source: ExerciseSource;
  caloriesPerMinute: CaloriesPerMinute;
}

export type Exercise = FlexibilityExercise | StrengthExercise | CardioExercise;
export type NewExercise =
  | Omit<CardioExercise, "id" | "source">
  | Omit<StrengthExercise, "id" | "source">
  | Omit<FlexibilityExercise, "id" | "source">;
