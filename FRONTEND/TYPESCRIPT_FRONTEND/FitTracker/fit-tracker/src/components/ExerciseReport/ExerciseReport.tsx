import type { Exercise } from "../../types/exercise";

interface ExerciseReportProps {
  exercises: Exercise[];
  apiExerciseIds: Exercise["id"][];
}

function groupExercisesByCategory(exercises: Exercise[]) {
  return {
    cardio: exercises.filter((exercise) => exercise.category === "cardio"),

    strength: exercises.filter((exercise) => exercise.category === "strength"),

    flexibility: exercises.filter(
      (exercise) => exercise.category === "flexibility",
    ),
  };
}

function calculateReportTotals(exercises: Exercise[]) {
  const totalMinutes = exercises.reduce(
    (total, exercise) => total + exercise.duration,
    0,
  );

  return {
    totalExercises: exercises.length,
    totalMinutes,
  };
}

export function ExerciseReport({
  exercises,
  apiExerciseIds,
}: ExerciseReportProps) {
  const groupedExercises = groupExercisesByCategory(exercises);

  const totals = calculateReportTotals(exercises);

  const apiExercises = exercises.filter((exercise) =>
    apiExerciseIds.includes(exercise.id),
  );

  const localExercises = exercises.filter(
    (exercise) => !apiExerciseIds.includes(exercise.id),
  );

  return (
    <section className="exercise-report">
      <h2>Reporte de ejercicios</h2>

      <p>Total de ejercicios: {totals.totalExercises}</p>

      <p>Tiempo total: {totals.totalMinutes} minutos</p>

      <p>Ejercicios locales: {localExercises.length}</p>

      <p>Ejercicios de API Ninjas: {apiExercises.length}</p>

      <h3>Cardio ({groupedExercises.cardio.length})</h3>
      <ul>
        {groupedExercises.cardio.map((exercise) => (
          <li key={exercise.id}>
            {exercise.name}, {exercise.duration} min
            {" | "}
            Distancia: {exercise.distance} km
          </li>
        ))}
      </ul>

      <h3>Fuerza ({groupedExercises.strength.length})</h3>
      <ul>
        {groupedExercises.strength.map((exercise) => (
          <li key={exercise.id}>
            {exercise.name}, {exercise.duration} min
            {" | "}
            Volumen: {exercise.sets * exercise.reps * exercise.weight} kg
          </li>
        ))}
      </ul>

      <h3>Flexibilidad ({groupedExercises.flexibility.length})</h3>
      <ul>
        {groupedExercises.flexibility.map((exercise) => (
          <li key={exercise.id}>
            {exercise.name}, {exercise.duration} min
            {" | "}
            Poses: {exercise.poses}
          </li>
        ))}
      </ul>
    </section>
  );
}
