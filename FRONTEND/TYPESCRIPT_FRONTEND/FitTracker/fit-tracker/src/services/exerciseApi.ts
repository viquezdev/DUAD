const API_KEY = import.meta.env.VITE_API_NINJAS_KEY;

export async function searchExercises(muscle: string): Promise<unknown[]> {
  const response = await fetch(
    `https://api.api-ninjas.com/v1/exercises?muscle=${encodeURIComponent(
      muscle,
    )}`,
    {
      method: "GET",
      headers: {
        "X-Api-Key": API_KEY,
      },
    },
  );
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
