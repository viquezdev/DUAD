import { useState } from "react";
import { searchExercises } from "../../services/exerciseApi";
import {
  isValidApiExercise,
  getApiExerciseErrors,
  getPartialApiExercise,
} from "../../utils/validateApiExercise";
import type { ApiExercise } from "../../types/apiExercise";
import type { NewExercise } from "../../types/exercise";
import {
  transformApiExercise,
  isCompatibleApiExercise,
  getExerciseCategory,
} from "../../utils/transformApiExercise";
import type { SearchHistory } from "../../types/searchHistory";
import type { ExerciseSearchFilters } from "../../types/exerciseSearchFilters";
import "./ExerciseSearch.css";

function ExerciseSearch({
  onSelectExercise,
  onSelectInvalidExercise,
}: ExerciseSearchProps) {
  const [muscle, setMuscle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validExercises, setValidExercises] = useState<ApiExercise[]>([]);
  const [invalidExercises, setInvalidExercises] = useState<unknown[]>([]);
  const [filterName, setFilterName] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("");
  const compatibleExercises = validExercises.filter(isCompatibleApiExercise);
  const incompatibleExercises = validExercises.filter(
    (exercise) => !isCompatibleApiExercise(exercise),
  );
  const [searchHistory, setSearchHistory] = useState<SearchHistory[]>([]);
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
      const filters: ExerciseSearchFilters = {
        muscle: muscle,
        name: filterName,
        type: filterType,
        difficulty: filterDifficulty,
      };

      const results = await searchExercises(filters);
      const valid = results.filter(isValidApiExercise);
      const invalid = results.filter(
        (exercise) => !isValidApiExercise(exercise),
      );
      setValidExercises(valid);
      setInvalidExercises(invalid);
      const compatible = valid.filter(isCompatibleApiExercise);
      const incompatible = valid.filter(
        (exercise) => !isCompatibleApiExercise(exercise),
      );
      setSearchHistory((currentHistory) => [
        ...currentHistory,
        {
          filters,
          date: new Date().toISOString(),
          validCount: valid.length,
          invalidCount: invalid.length,
          compatibleCount: compatible.length,
          incompatibleCount: incompatible.length,
        },
      ]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Ocurrió un error inesperado.",
      );
    } finally {
      setLoading(false);
    }
  };
  const handleDiscardInvalidExercise = (index: number) => {
    setInvalidExercises((currentExercises) =>
      currentExercises.filter((_, exerciseIndex) => exerciseIndex !== index),
    );
  };
  const handleDiscardIncompatibleExercise = (selectedExercise: ApiExercise) => {
    setValidExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise !== selectedExercise),
    );
  };
  const handleSelectInvalidExercise = (exercise: unknown) => {
    const partialExercise = getPartialApiExercise(exercise);

    const initialValues: Partial<Pick<NewExercise, "name" | "category">> = {};

    if (partialExercise.name !== undefined) {
      initialValues.name = partialExercise.name;
    }

    if (partialExercise.type !== undefined) {
      const category = getExerciseCategory(partialExercise.type);

      if (category !== null) {
        initialValues.category = category;
      }
    }

    onSelectInvalidExercise(initialValues);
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
          <div className="api-search-field">
            <label htmlFor="filter-name">Filtrar por nombre</label>
            <input
              id="filter-name"
              type="text"
              value={filterName}
              onChange={(event) => setFilterName(event.target.value)}
              placeholder="Ej. bench press"
            />
          </div>
          <div className="api-search-field">
            <label htmlFor="filter-type">Filtrar por tipo</label>
            <select
              id="filter-type"
              value={filterType}
              onChange={(event) => setFilterType(event.target.value)}
            >
              <option value="">Todos los tipos</option>
              <option value="strength">Fuerza</option>
              <option value="cardio">Cardio</option>
              <option value="stretching">Flexibilidad</option>
            </select>
          </div>
          <div className="api-search-field">
            <label htmlFor="filter-difficulty">Filtrar por dificultad</label>

            <select
              id="filter-difficulty"
              value={filterDifficulty}
              onChange={(event) => setFilterDifficulty(event.target.value)}
            >
              <option value="">Todas las dificultades</option>
              <option value="beginner">Principiante</option>
              <option value="intermediate">Intermedio</option>
              <option value="expert">Experto</option>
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
      <p>Resultados encontrados: {compatibleExercises.length}</p>
      <div className="api-exercise-list">
        {compatibleExercises.map((exercise, index) => (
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
      {incompatibleExercises.length > 0 && (
        <section className="incompatible-exercises">
          <h3>Ejercicios no compatibles ({incompatibleExercises.length})</h3>

          <p>
            Estos ejercicios tienen datos válidos, pero su tipo todavía no es
            compatible con FitTracker.
          </p>

          {incompatibleExercises.map((exercise, index) => (
            <article
              className="incompatible-exercise-card"
              key={`${exercise.name}-${index}`}
            >
              <h4>{exercise.name}</h4>

              <p>
                <strong>Tipo:</strong> {exercise.type}
              </p>

              <p>
                <strong>Grupo muscular:</strong> {exercise.muscle}
              </p>

              <p>
                <strong>Dificultad:</strong> {exercise.difficulty}
              </p>

              <p>
                <strong>Motivo:</strong> El tipo de ejercicio "{exercise.type}"
                no tiene una categoría equivalente en FitTracker.
              </p>

              <div className="incompatible-exercise-actions">
                <span>No registrable</span>

                <button
                  type="button"
                  onClick={() => handleDiscardIncompatibleExercise(exercise)}
                >
                  Descartar ejercicio
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {invalidExercises.length > 0 && (
        <section className="invalid-exercises">
          <div className="invalid-exercises-heading">
            <div>
              <h3>Ejercicios con datos incompletos</h3>
              <p>
                Estos ejercicios no cumplen los requisitos para ser registrados.
              </p>
            </div>

            <span className="invalid-exercises-count">
              {invalidExercises.length}
            </span>
          </div>

          <div className="invalid-exercises-list">
            {invalidExercises.map((exercise, index) => (
              <article className="invalid-exercise-card" key={index}>
                <div className="invalid-exercise-title">
                  <span className="invalid-exercise-icon">!</span>
                  <h4>Ejercicio #{index + 1}</h4>
                </div>

                <p>
                  <strong>Nombre:</strong>{" "}
                  {typeof exercise === "object" &&
                  exercise !== null &&
                  "name" in exercise &&
                  typeof exercise.name === "string"
                    ? exercise.name
                    : "Nombre no disponible"}
                </p>

                <p className="invalid-exercise-message">
                  <strong>Estado:</strong> ejercicios con datos incompletos.
                </p>

                <p>
                  <strong>Campos que necesitan corrección:</strong>
                </p>

                <ul className="invalid-exercise-errors">
                  {getApiExerciseErrors(exercise).map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>

                <span className="invalid-exercise-label">
                  No se puede registrar
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectInvalidExercise(exercise)}
                >
                  Completar datos
                </button>
                <button
                  type="button"
                  onClick={() => handleDiscardInvalidExercise(index)}
                >
                  Descartar ejercicio
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="search-history">
        <div className="search-history-heading">
          <h3>Historial de búsquedas</h3>

          <span>{searchHistory.length} búsquedas</span>
        </div>

        {searchHistory.length === 0 ? (
          <p className="search-history-empty">
            Aún no has realizado búsquedas.
          </p>
        ) : (
          <div className="search-history-list">
            {searchHistory.map((search, index) => (
              <article
                className="search-history-card"
                key={`${search.date}-${index}`}
              >
                <div className="search-history-card-heading">
                  <h4>Búsqueda #{index + 1}</h4>

                  <time dateTime={search.date}>
                    {new Date(search.date).toLocaleString("es-CR")}
                  </time>
                </div>

                <div className="search-history-filters">
                  <div>
                    <span>Grupo muscular</span>
                    <strong>{search.filters.muscle}</strong>
                  </div>

                  <div>
                    <span>Nombre</span>
                    <strong>{search.filters.name?.trim() || "Todos"}</strong>
                  </div>

                  <div>
                    <span>Tipo</span>
                    <strong>{search.filters.type || "Todos"}</strong>
                  </div>

                  <div>
                    <span>Dificultad</span>
                    <strong>{search.filters.difficulty || "Todas"}</strong>
                  </div>
                </div>

                <div className="search-history-stats">
                  <div className="history-stat history-valid">
                    <strong>{search.validCount}</strong>
                    <span>Válidos</span>
                  </div>

                  <div className="history-stat history-compatible">
                    <strong>{search.compatibleCount}</strong>
                    <span>Compatibles</span>
                  </div>

                  <div className="history-stat history-incompatible">
                    <strong>{search.incompatibleCount}</strong>
                    <span>Incompatibles</span>
                  </div>

                  <div className="history-stat history-invalid">
                    <strong>{search.invalidCount}</strong>
                    <span>Inválidos</span>
                  </div>
                </div>

                <div className="search-history-total">
                  <span>Total de ejercicios recibidos</span>

                  <strong>{search.validCount + search.invalidCount}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

interface ExerciseSearchProps {
  onSelectExercise: (exercise: Pick<NewExercise, "name" | "category">) => void;

  onSelectInvalidExercise: (
    exercise: Partial<Pick<NewExercise, "name" | "category">>,
  ) => void;
}
export default ExerciseSearch;
