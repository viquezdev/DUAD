import type { ExerciseSearchFilters } from "../types/exerciseSearchFilters";

const API_KEY = import.meta.env.VITE_API_NINJAS_KEY;

export async function searchExercises(
  filters: ExerciseSearchFilters,
): Promise<unknown[]> {
  const params = new URLSearchParams();

  params.set("muscle", filters.muscle);

  if (filters.name?.trim()) {
    params.set("name", filters.name.trim());
  }

  if (filters.type) {
    params.set("type", filters.type);
  }

  if (filters.difficulty) {
    params.set("difficulty", filters.difficulty);
  }
  if (!API_KEY) {
    throw new Error("No se configuró la clave de API Ninjas.");
  }
  const url = `https://api.api-ninjas.com/v1/exercises?${params.toString()}`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "X-Api-Key": API_KEY,
    },
  });
  if (!response.ok) {
    throw new Error(`Error al consultar API Ninjas: ${response.status}`);
  }
  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("La respuesta de API Ninjas no tiene el formato esperado.");
  }

  const exercises: unknown[] = data;

  return exercises;
}
