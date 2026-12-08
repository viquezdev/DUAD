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

export function getApiExerciseErrors(value: unknown): string[] {
  const errors: string[] = [];

  if (!isObject(value)) {
    return ["El ejercicio no tiene una estructura válida."];
  }

  if (!isNonEmptyString(value.name)) {
    errors.push("El nombre está vacío o no es válido.");
  }

  if (!isNonEmptyString(value.type)) {
    errors.push("El tipo está vacío o no es válido.");
  }

  if (!isNonEmptyString(value.muscle)) {
    errors.push("El grupo muscular está vacío o no es válido.");
  }

  if (!isNonEmptyString(value.difficulty)) {
    errors.push("La dificultad está vacía o no es válida.");
  }

  if (!isNonEmptyString(value.instructions)) {
    errors.push("Las instrucciones están vacías o no son válidas.");
  }

  if (!isStringArray(value.equipments)) {
    errors.push("El equipamiento no tiene un formato válido.");
  }

  if (
    value.safety_info !== undefined &&
    typeof value.safety_info !== "string"
  ) {
    errors.push("La información de seguridad no tiene un formato válido.");
  }

  return errors;
}

export function isValidApiExercise(value: unknown): value is ApiExercise {
  return getApiExerciseErrors(value).length === 0;
}

export function getPartialApiExercise(
  value: unknown,
): Partial<Pick<ApiExercise, "name" | "type">> {
  const exercise: Partial<Pick<ApiExercise, "name" | "type">> = {};

  if (!isObject(value)) {
    return exercise;
  }

  if (isNonEmptyString(value.name)) {
    exercise.name = value.name;
  }

  if (isNonEmptyString(value.type)) {
    exercise.type = value.type;
  }

  return exercise;
}
