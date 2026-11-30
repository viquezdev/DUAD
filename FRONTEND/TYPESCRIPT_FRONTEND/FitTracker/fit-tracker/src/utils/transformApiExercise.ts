import type { ApiExercise } from "../types/apiExercise";
import type { Exercise } from "../types/exercise";

function getExerciseCategory(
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

function generateExerciseId(): number {
  return Date.now();
}
