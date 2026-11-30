import { useState } from "react";
import { searchExercises } from "../../services/exerciseApi";
import { isValidApiExercise } from "../../utils/validateApiExercise";
import type { ApiExercise } from "../../types/apiExercise";
function ExerciseSearch() {
  const [muscle, setMuscle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validExercises, setValidExercises] = useState<ApiExercise[]>([]);
  const [invalidExercises, setInvalidExercises] = useState<unknown[]>([]);
  const handleSearch = async () => {
    if (!muscle) {
      setError("Seleccione un grupo muscular.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setValidExercises([]);
      setInvalidExercises([]);

      const results = await searchExercises(muscle);
      const valid = results.filter(isValidApiExercise);
      const invalid = results.filter(
        (exercise) => !isValidApiExercise(exercise),
      );
      setValidExercises(valid);
      setInvalidExercises(invalid);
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
      {validExercises.length > 0 && (
        <div>
          <h3>Ejercicios válidos</h3>

          {validExercises.map((exercise, index) => (
            <pre key={index}>{JSON.stringify(exercise, null, 2)}</pre>
          ))}
        </div>
      )}
      {invalidExercises.length > 0 && (
        <div>
          <h3>Ejercicios con datos incompletos</h3>

          {invalidExercises.map((exercise, index) => (
            <pre key={index}>{JSON.stringify(exercise, null, 2)}</pre>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExerciseSearch;
