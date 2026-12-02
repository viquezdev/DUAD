import type { ApiExercise } from "../types/apiExercise";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isNonEmptyString);
}

export function isValidApiExercise(value: unknown): value is ApiExercise {
  if (!isObject(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.name) &&
    isNonEmptyString(value.type) &&
    isNonEmptyString(value.muscle) &&
    isNonEmptyString(value.difficulty) &&
    isNonEmptyString(value.instructions) &&
    isStringArray(value.equipments)
  );
}
