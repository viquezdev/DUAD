import { useState } from "react";
import { searchExercises } from "../../services/exerciseApi";

function ExerciseSearch() {
  const [muscle, setMuscle] = useState("");
  const [exercises, setExercises] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handleSearch = async () => {
    if (!muscle) {
      setError("Seleccione un grupo muscular.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setExercises([]);

      const results = await searchExercises(muscle);

      setExercises(results);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Ocurrió un error inesperado.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <section>
      <h2>Buscar ejercicios externos</h2>

      <label htmlFor="muscle">Grupo muscular:</label>

      <select
        id="muscle"
        value={muscle}
        onChange={(event) => {
          setMuscle(event.target.value);
          setError(null);
        }}
      >
        <option value="">Seleccione un grupo muscular</option>
        <option value="biceps">Bíceps</option>
        <option value="chest">Pecho</option>
        <option value="triceps">Tríceps</option>
        <option value="quadriceps">Cuádriceps</option>
        <option value="hamstrings">Isquiotibiales</option>
        <option value="abdominals">Abdominales</option>
        <option value="glutes">Glúteos</option>
        <option value="calves">Pantorrillas</option>
      </select>
      <button
        type="button"
        onClick={handleSearch}
        disabled={loading || !muscle}
      >
        {loading ? "Buscando..." : "Buscar ejercicios"}
      </button>
      {error && <p role="alert">{error}</p>}
      {exercises.length > 0 && (
        <div>
          <h3>Resultados de la búsqueda</h3>

          {exercises.map((exercise, index) => (
            <pre key={index}>{JSON.stringify(exercise, null, 2)}</pre>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExerciseSearch;
