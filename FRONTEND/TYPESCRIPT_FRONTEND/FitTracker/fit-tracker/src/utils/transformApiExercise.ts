import type { ApiExercise } from "../types/apiExercise";
import type { Exercise, NewExercise } from "../types/exercise";

export function getExerciseCategory(
  type: ApiExercise["type"],
): Exercise["category"] | null {
  switch (type) {
    case "strength":
    case "powerlifting":
      return "strength";

    case "cardio":
      return "cardio";

    case "stretching":
      return "flexibility";

    default:
      return null;
  }
}

export function isCompatibleApiExercise(exercise: ApiExercise): boolean {
  return getExerciseCategory(exercise.type) !== null;
}

export function transformApiExercise(
  exercise: ApiExercise,
): Pick<NewExercise, "name" | "category"> | null {
  const category = getExerciseCategory(exercise.type);

  if (category === null) {
    return null;
  }

  return {
    name: exercise.name,
    category: category,
  };
}
