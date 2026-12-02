import type { CardioExercise } from "./cardioExercise";
import type { StrengthExercise } from "./strengthExercise";
import type { FlexibilityExercise } from "./flexibilityExercise";
import type { WorkoutStatus } from "./workoutStatus";

export interface CardioRoutineExercise extends CardioExercise {
  status: WorkoutStatus;
  caloriesBurned: number;
}

export interface StrengthRoutineExercise extends StrengthExercise {
  status: WorkoutStatus;
}

export interface FlexibilityRoutineExercise extends FlexibilityExercise {
  status: WorkoutStatus;
  comment?: string;
}

export type RoutineExercise =
  | CardioRoutineExercise
  | StrengthRoutineExercise
  | FlexibilityRoutineExercise;
