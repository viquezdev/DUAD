import type { ApiExercise } from "../types/apiExercise";
import type { Exercise } from "../types/exercise";
import type { NewExercise } from "../types/exercise";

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

function isValidExerciseCategory(
  category: Exercise["category"] | null,
): category is Exercise["category"] {
  return category !== null;
}

export function transformApiExercise(
  exercise: ApiExercise,
): Pick<NewExercise, "name" | "category"> | null {
  const category = getExerciseCategory(exercise.type);

  if (!isValidExerciseCategory(category)) {
    return null;
  }

  switch (category) {
    case "cardio":
      return {
        name: exercise.name,
        category: "cardio",
      };

    case "strength":
      return {
        name: exercise.name,
        category: "strength",
      };

    case "flexibility":
      return {
        name: exercise.name,
        category: "flexibility",
      };
  }
}
