import { useState } from "react";
import { searchExercises } from "../../services/exerciseApi";
import { isValidApiExercise } from "../../utils/validateApiExercise";
import type { ApiExercise } from "../../types/apiExercise";
import type { NewExercise } from "../../types/exercise";
import { transformApiExercise } from "../../utils/transformApiExercise";
import "./ExerciseSearch.css";

function ExerciseSearch({ onSelectExercise }: ExerciseSearchProps) {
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
      <section className="api-search">
        <div className="api-search-heading">
          <h2>Buscar ejercicios externos</h2>
          <p>
            Encuentra ejercicios según el grupo muscular que deseas trabajar.
          </p>
        </div>

        <div className="api-search-controls">
          <div className="api-search-field">
            <label htmlFor="muscle">Grupo muscular</label>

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
          </div>

          <button
            className="api-search-button"
            type="button"
            onClick={handleSearch}
            disabled={loading || !muscle}
          >
            {loading ? "Buscando..." : "Buscar ejercicios"}
          </button>
        </div>

        {error && (
          <p className="api-search-error" role="alert">
            {error}
          </p>
        )}
      </section>

      <div className="api-exercise-list">
        {validExercises.map((exercise, index) => (
          <article
            className="api-exercise-card"
            key={`${exercise.name}-${index}`}
          >
            <div className="api-exercise-header">
              <h3>{exercise.name}</h3>
              <span className="api-exercise-difficulty">
                {exercise.difficulty}
              </span>
            </div>

            <div className="api-exercise-info">
              <p>
                <strong>Tipo:</strong> {exercise.type}
              </p>
              <p>
                <strong>Músculo:</strong> {exercise.muscle}
              </p>
              <p>
                <strong>Equipamiento:</strong>{" "}
                {exercise.equipments.length > 0
                  ? exercise.equipments.join(", ")
                  : "Sin equipamiento"}
              </p>
            </div>

            <p className="api-exercise-instructions">{exercise.instructions}</p>

            <button
              type="button"
              onClick={() => {
                const transformedExercise = transformApiExercise(exercise);

                if (transformedExercise === null) return;

                onSelectExercise(transformedExercise);
              }}
            >
              Seleccionar ejercicio
            </button>
          </article>
        ))}
      </div>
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

interface ExerciseSearchProps {
  onSelectExercise: (exercise: Pick<NewExercise, "name" | "category">) => void;
}

export default ExerciseSearch;
