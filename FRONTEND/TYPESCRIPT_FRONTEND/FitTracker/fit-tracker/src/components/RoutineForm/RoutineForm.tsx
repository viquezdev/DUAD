import { useState } from "react";
import type { NewRoutine } from "../../types/weeklyRoutine";
import type { DayOfWeek } from "../../types/dayOfWeek";
import type { DaySession } from "../../types/daySession";
import type { RoutineExercise } from "../../types/routineExercise";
import type { Exercise } from "../../types/exercise";
import { calculateCalories } from "../../utils/fitness";

import "./RoutineForm.css";

function isDayOfWeek(value: string): value is DayOfWeek {
  return (
    value === "Lunes" ||
    value === "Martes" ||
    value === "Miércoles" ||
    value === "Jueves" ||
    value === "Viernes" ||
    value === "Sábado" ||
    value === "Domingo"
  );
}

interface RoutineFormProps {
  exercises: Exercise[];
  onCreateRoutine: (routine: NewRoutine) => boolean;
}

export const RoutineForm = ({
  exercises,
  onCreateRoutine,
}: RoutineFormProps) => {
  const [name, setName] = useState<string>("");
  const [day, setDay] = useState<DayOfWeek | "">("");
  const [exerciseName, setExerciseName] = useState<string>("");
  const [daySessions, setDaySessions] = useState<DaySession[]>([]);
  const [comment, setComment] = useState<string>("");
  const [flexibilityComment, setFlexibilityComment] = useState<string>("");
  const selectedExercise = exercises.find(
    (exercise) => exercise.name === exerciseName,
  );
  const createRoutineExercise = (exercise: Exercise): RoutineExercise => {
    switch (exercise.category) {
      case "cardio":
        return {
          ...exercise,
          id: Date.now(),
          status: "pending",
          caloriesBurned: calculateCalories(exercise),
        };

      case "strength":
        return {
          ...exercise,
          id: Date.now(),
          status: "pending",
        };

      case "flexibility":
        return {
          ...exercise,
          id: Date.now(),
          status: "pending",
          comment: flexibilityComment,
        };
    }
  };
  const handleAddExercise = () => {
    if (!selectedExercise || !day) {
      return;
    }
    const routineExercise = createRoutineExercise(selectedExercise);
    const existingSession = daySessions.find((session) => session.day === day);

    if (existingSession) {
      setDaySessions((currentSessions) =>
        currentSessions.map((session) => {
          if (session.day === day) {
            return {
              ...session,
              exercises: [...session.exercises, routineExercise],
              comment: comment.trim() ? comment : session.comment,
            };
          }

          return session;
        }),
      );
    } else {
      const newDaySession: DaySession = {
        day,
        exercises: [routineExercise],
        comment,
      };

      setDaySessions((currentSessions) => [...currentSessions, newDaySession]);
    }

    setExerciseName("");
    setComment("");
  };
  const handleCreateRoutine = (): boolean => {
    const newRoutine: NewRoutine = {
      name,
      startDate: new Date(),
      sessions: daySessions,
    };
    return onCreateRoutine(newRoutine);
  };
  return (
    <div className="routine-form">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim() || daySessions.length === 0) {
            return;
          }
          const wasCreated = handleCreateRoutine();
          if (!wasCreated) {
            return;
          }
          setName("");
          setDay("");
          setExerciseName("");
          setDaySessions([]);
          setComment("");
          setFlexibilityComment("");
        }}
      >
        <h2>Crear rutina</h2>
        <label htmlFor="routine-name">Nombre de la rutina:</label>
        <input
          type="text"
          id="routine-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="day">Día de la rutina:</label>
        <select
          id="day"
          value={day}
          onChange={(e) => {
            const newDayOfWeek = e.target.value;
            if (isDayOfWeek(newDayOfWeek)) {
              setDay(newDayOfWeek);
            }
          }}
        >
          <option value="">Seleccione un día</option>
          <option value="Lunes">Lunes</option>
          <option value="Martes">Martes</option>
          <option value="Miércoles">Miércoles</option>
          <option value="Jueves">Jueves</option>
          <option value="Viernes">Viernes</option>
          <option value="Sábado">Sábado</option>
          <option value="Domingo">Domingo</option>
        </select>
        <label htmlFor="routine-exercise">Ejercicio:</label>

        <select
          id="routine-exercise"
          value={exerciseName}
          onChange={(e) => setExerciseName(e.target.value)}
        >
          <option value="">Seleccione un ejercicio</option>

          {exercises.map((exercise) => (
            <option key={exercise.id} value={exercise.name}>
              {exercise.name}
            </option>
          ))}
        </select>
        {selectedExercise?.category === "flexibility" && (
          <>
            <label htmlFor="flexibility-comment">
              Comentario del ejercicio:
            </label>
            <textarea
              id="flexibility-comment"
              value={flexibilityComment}
              onChange={(e) => setFlexibilityComment(e.target.value)}
              placeholder="Escribe un comentario para el ejercicio de flexibilidad..."
            />
          </>
        )}
        <label htmlFor="routine-comment">Comentario de la sesión:</label>
        <textarea
          id="routine-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Escribe un comentario para esta sesión..."
        />
        <button
          className="btn-session"
          type="button"
          onClick={handleAddExercise}
        >
          Agregar sesión
        </button>
        <section>
          <h3>Sesiones de la rutina</h3>

          {daySessions.map((session) => (
            <div key={session.day}>
              <h4>{session.day}</h4>

              {session.exercises.map((exercise) => (
                <div key={exercise.id}>
                  <p>{exercise.name}</p>

                  {exercise.category === "flexibility" && exercise.comment && (
                    <p>Comentario del ejercicio: {exercise.comment}</p>
                  )}
                </div>
              ))}

              {session.comment && (
                <p>Comentario de la sesión: {session.comment}</p>
              )}
            </div>
          ))}
        </section>
        <button type="submit">Crear rutina</button>
      </form>
    </div>
  );
};

export default RoutineForm;
