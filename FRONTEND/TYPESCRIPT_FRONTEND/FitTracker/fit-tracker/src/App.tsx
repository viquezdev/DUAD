import { UserForm } from "./components/UserForm/UserForm";
import type { UserFormData } from "./components/UserForm/UserForm";
import { useState } from "react";
import { ExerciseForm } from "./components/ExerciseForm/ExerciseForm";
import type { Exercise, NewExercise } from "./types/exercise";
import type { WeeklyRoutine, NewRoutine } from "./types/weeklyRoutine";
import type { DayOfWeek } from "./types/dayOfWeek";
import type { RoutineExercise } from "./types/routineExercise";
import { RoutineView } from "./components/RoutineView/RoutineView";
import { WeeklyLoadView } from "./components/WeeklyLoadView/WeeklyLoadView";
import type { Instructor } from "./types/instructor";
import { InstructorForm } from "./components/InstructorForm/InstructorForm";
import type { InstructorFormData } from "./components/InstructorForm/InstructorForm";
import type { InstructorId } from "./types/instructorId";
import type { UserId } from "./types/userId";
import { AssignmentForm } from "./components/AssignmentForm/AssignmentForm";
import { InstructorView } from "./components/InstructorView/InstructorView";
import {
  calculateCalories,
  formatDuration,
  calculatePace,
  findLongestExercise,
  findHighestCalorieExercise,
  calculateCaloriePercentage,
  calculateWeeklyLoad,
  getRestRecommendation,
} from "./utils/fitness";
import { RoutineForm } from "./components/RoutineForm/RoutineForm";
import type { User } from "./types/user";
import { ExerciseCatalog } from "./components/ExerciseCatalog/ExerciseCatalog";
import ExerciseSearch from "./components/ExerciseSearch/ExerciseSearch";
import { ExerciseReport } from "./components/ExerciseReport/ExerciseReport";
import type { ProfileType } from "./types/profileType";
import { useGenericStore } from "./hooks/useGenericStore";
import type { ExerciseSource } from "./types/exerciseSource";
import "./App.css";

function isProfileType(value: string): value is ProfileType {
  return value === "user" || value === "instructor";
}

function App() {
  const { store: exerciseStore, items: exercises } =
    useGenericStore<Exercise>();
  const { store: userStore, items: users } = useGenericStore<User>();
  const { store: routineStore, items: routines } =
    useGenericStore<WeeklyRoutine>();
  const [selectedUserId, setSelectedUserId] = useState<User["id"] | null>(null);
  const selectedUser =
    selectedUserId !== null
      ? (userStore.getById(selectedUserId) ?? null)
      : null;
  const selectedRoutine: WeeklyRoutine | null =
    selectedUser?.routineId !== undefined
      ? (routineStore.getById(selectedUser.routineId) ?? null)
      : null;
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [profileType, setProfileType] = useState<"user" | "instructor">("user");
  const [selectedApiExercise, setSelectedApiExercise] = useState<Pick<
    NewExercise,
    "name" | "category"
  > | null>(null);
  const [selectedInvalidExercise, setSelectedInvalidExercise] =
    useState<Partial<Pick<NewExercise, "name" | "category">> | null>(null);
  const [exerciseFormKey, setExerciseFormKey] = useState<number>(0);
  const [invalidExercises, setInvalidExercises] = useState<unknown[]>([]);
  const handleInvalidExercisesUpdate = (exercises: unknown[]) => {
    setInvalidExercises(exercises);
  };
  const handleDiscardInvalidExercise = (index: number) => {
    setInvalidExercises((currentExercises) =>
      currentExercises.filter((_, exerciseIndex) => exerciseIndex !== index),
    );
  };
  const handleSelectApiExercise = (
    exercise: Pick<NewExercise, "name" | "category">,
  ) => {
    setSelectedApiExercise(exercise);
    setSelectedInvalidExercise(null);

    setExerciseFormKey((currentKey) => currentKey + 1);
  };
  const handleSelectInvalidExercise = (
    exercise: Partial<Pick<NewExercise, "name" | "category">>,
  ) => {
    setSelectedInvalidExercise(exercise);
    setSelectedApiExercise(null);

    setExerciseFormKey((currentKey) => currentKey + 1);
  };
  const handleApiExerciseSubmit = (data: NewExercise) => {
    handleExerciseSubmit(data, "api");
    setSelectedApiExercise(null);
  };
  const handleInvalidExerciseSubmit = (data: NewExercise) => {
    handleExerciseSubmit(data, "api");
    setSelectedInvalidExercise(null);
  };
  const handleUserSubmit = (data: UserFormData) => {
    const currentUsers = userStore.getAll();
    const newUserId =
      currentUsers.length === 0
        ? 1
        : Math.max(...currentUsers.map((user) => user.id)) + 1;
    const newUser: User = {
      ...data,
      id: newUserId,
    };
    const wasAdded = userStore.add(newUser);
    if (wasAdded) {
      setSelectedUserId(newUserId);
    }
  };
  const handleInstructorSubmit = (data: InstructorFormData) => {
    const newInstructorId = instructors.length + 1;
    setInstructors((currentInstructors) => [
      ...currentInstructors,
      {
        id: newInstructorId,
        name: data.name,
        age: data.age,
        email: data.email,
        assignedUsers: [],
      },
    ]);
  };
  const handleExerciseSubmit = (
    data: NewExercise,
    source: ExerciseSource = "local",
  ): Exercise["id"] => {
    const currentExercises = exerciseStore.getAll();
    const nextId =
      currentExercises.length === 0
        ? 1
        : Math.max(...currentExercises.map((exercise) => exercise.id)) + 1;

    const newExercise: Exercise = {
      ...data,
      id: nextId,
      source,
    };

    exerciseStore.add(newExercise);

    return nextId;
  };
  const handleRoutineCreate = (data: NewRoutine): boolean => {
    if (selectedUserId === null) {
      return false;
    }
    const user = userStore.getById(selectedUserId);
    if (!user) {
      return false;
    }
    const previousRoutineId = user.routineId;
    const currentRoutines = routineStore.getAll();
    const newRoutineId =
      currentRoutines.length === 0
        ? 1
        : Math.max(...currentRoutines.map((routine) => routine.id)) + 1;
    const newRoutine: WeeklyRoutine = {
      ...data,
      id: newRoutineId,
    };
    const wasAdded = routineStore.add(newRoutine);
    if (!wasAdded) {
      return false;
    }
    const updateUser = userStore.update(user.id, { routineId: newRoutine.id });
    if (!updateUser) {
      routineStore.remove(newRoutine.id);
      return false;
    }
    if (previousRoutineId !== undefined) {
      routineStore.remove(previousRoutineId);
    }
    return true;
  };
  const handleUpdateSessionComment = (day: DayOfWeek, comment: string) => {
    if (selectedRoutine === null) {
      return;
    }
    const updatedSessions = selectedRoutine.sessions.map((session) =>
      session.day === day ? { ...session, comment } : session,
    );

    routineStore.update(selectedRoutine.id, { sessions: updatedSessions });
  };
  const handleUpdateExerciseStatus = (
    day: DayOfWeek,
    exerciseId: RoutineExercise["id"],
    status: RoutineExercise["status"],
  ) => {
    if (selectedRoutine === null) {
      return;
    }
    const updatedSessions = selectedRoutine.sessions.map((session) => {
      if (session.day === day) {
        const updatedExercises = session.exercises.map((exercise) =>
          exercise.id === exerciseId ? { ...exercise, status } : exercise,
        );
        return { ...session, exercises: updatedExercises };
      }
      return session;
    });
    routineStore.update(selectedRoutine.id, { sessions: updatedSessions });
  };

  const handleAssignUser = (instructorId: InstructorId, userId: UserId) => {
    const userExists = userStore.getById(userId) !== undefined;

    if (!userExists) {
      return;
    }

    setInstructors((currentInstructors) => {
      const instructorExists = currentInstructors.some(
        (instructor) => instructor.id === instructorId,
      );

      const alreadyAssigned = currentInstructors.some((instructor) =>
        instructor.assignedUsers.includes(userId),
      );

      if (!instructorExists || alreadyAssigned) {
        return currentInstructors;
      }

      return currentInstructors.map((instructor) =>
        instructor.id === instructorId
          ? {
              ...instructor,
              assignedUsers: [...instructor.assignedUsers, userId],
            }
          : instructor,
      );
    });
  };
  const longestExercise = findLongestExercise(exercises);
  const highestCalorieExercise = findHighestCalorieExercise(exercises);
  const totalCalories = exercises.reduce(
    (total, exercise) => total + calculateCalories(exercise),
    0,
  );
  const weeklyLoad = selectedRoutine
    ? calculateWeeklyLoad(selectedRoutine)
    : null;
  const restRecommendation = weeklyLoad
    ? getRestRecommendation(weeklyLoad)
    : null;

  return (
    <>
      <header className="app-header">
        <div className="app-header-content">
          <h1>FitTracker</h1>
          <p>Seguimiento de entrenamiento y progreso físico</p>
        </div>
      </header>

      <main className="App">
        <section className="forms-container">
          <div className="column-heading">
            <span className="section-label">GESTIÓN GENERAL</span>
            <h2>Administración</h2>
          </div>

          <section className="card">
            <h2>Registro de perfiles</h2>

            <label htmlFor="profileType">Tipo de perfil:</label>
            <select
              id="profileType"
              value={profileType}
              onChange={(e) => {
                const newProfileType = e.target.value;
                if (isProfileType(newProfileType))
                  setProfileType(newProfileType);
              }}
            >
              <option value="user">Usuario</option>
              <option value="instructor">Instructor</option>
            </select>

            {profileType === "user" ? (
              <UserForm onSubmit={handleUserSubmit} />
            ) : (
              <InstructorForm onSubmit={handleInstructorSubmit} />
            )}
          </section>

          <section className="card">
            <h2>Asignación de usuarios</h2>
            <AssignmentForm
              instructors={instructors}
              users={users}
              onAssignUser={handleAssignUser}
            />
          </section>

          <section className="card">
            <h2>Instructores y usuarios asignados</h2>
            <InstructorView
              instructors={instructors}
              users={users}
              routines={routines}
            />
          </section>

          <section className="card">
            <h2>Registrar ejercicio</h2>
            <ExerciseForm onSubmit={handleExerciseSubmit} />
          </section>
          <section className="card">
            <ExerciseSearch
              onSelectExercise={handleSelectApiExercise}
              onSelectInvalidExercise={handleSelectInvalidExercise}
              invalidExercises={invalidExercises}
              onInvalidExercisesUpdate={handleInvalidExercisesUpdate}
              onDiscardInvalidExercise={handleDiscardInvalidExercise}
            />
            {selectedApiExercise && (
              <section className="card">
                <h2>Completar ejercicio de API Ninjas</h2>

                <ExerciseForm
                  key={exerciseFormKey}
                  initialValues={selectedApiExercise}
                  lockCategory
                  onSubmit={handleApiExerciseSubmit}
                />
              </section>
            )}
            {selectedInvalidExercise !== null && (
              <section className="card">
                <h2>Completar ejercicio incompleto</h2>

                <p>
                  Completa los datos necesarios para registrar este ejercicio en
                  el catálogo local.
                </p>

                <ExerciseForm
                  key={exerciseFormKey}
                  initialValues={selectedInvalidExercise}
                  onSubmit={handleInvalidExerciseSubmit}
                />

                <button
                  type="button"
                  onClick={() => setSelectedInvalidExercise(null)}
                >
                  Cancelar
                </button>
              </section>
            )}
          </section>
          <section className="card">
            <h2>Ejercicios registrados</h2>

            {exercises.length === 0 ? (
              <p>Aún no hay ejercicios registrados.</p>
            ) : (
              exercises.map((exercise) => {
                const pace = calculatePace(exercise);

                return (
                  <p key={exercise.id}>
                    {exercise.name} - {formatDuration(exercise.duration)} -{" "}
                    {calculateCalories(exercise)} cal
                    {pace !== null ? ` - Pace: ${pace} min/km` : ""}
                  </p>
                );
              })
            )}

            <p>Total de calorías: {totalCalories}</p>
          </section>

          <section className="card">
            <ExerciseCatalog exercises={exercises} />
          </section>

          <section className="card">
            <h2>Resumen comparativo</h2>

            {longestExercise && (
              <p>
                Mayor duración: {longestExercise.name} (
                {longestExercise.duration} min)
              </p>
            )}

            {highestCalorieExercise && (
              <p>
                Más calorías: {highestCalorieExercise.name} (
                {calculateCalories(highestCalorieExercise)} cal,{" "}
                {calculateCaloriePercentage(
                  highestCalorieExercise,
                  totalCalories,
                )}
                % del total)
              </p>
            )}

            <h3>Contribución al total de calorías:</h3>

            {exercises.map((exercise) => (
              <p key={exercise.id}>
                {exercise.name} ({calculateCalories(exercise)} cal,{" "}
                {calculateCaloriePercentage(exercise, totalCalories)}% del
                total)
              </p>
            ))}
          </section>
          <section className="card">
            <ExerciseReport
              exercises={exercises}
              invalidExercises={invalidExercises}
            />
          </section>
        </section>

        <section className="results-container">
          <div className="column-heading">
            <span className="section-label">CONTROL Y PROGRESO</span>
            <h2>Seguimiento de usuarios</h2>
          </div>

          <section className="card">
            <h2>Seleccionar usuario</h2>

            <select
              value={selectedUserId ?? ""}
              onChange={(event) => {
                setSelectedUserId(
                  event.target.value === "" ? null : Number(event.target.value),
                );
              }}
            >
              <option value="">Seleccione un usuario</option>

              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>

            {!selectedUser && (
              <p>Seleccione un usuario para consultar o gestionar su rutina.</p>
            )}
          </section>

          {selectedUser && (
            <section className="card">
              <h2>Perfil del usuario</h2>
              <p>Nombre: {selectedUser.name}</p>
              <p>Edad: {selectedUser.age}</p>
              <p>Nivel: {selectedUser.experienceLevel}</p>
              <p>Membresía: {selectedUser.membershipPlan}</p>
              <p>
                Fecha de inicio:{" "}
                {selectedUser.startDate.toLocaleDateString("es-CR")}
              </p>
              <p>
                Membresía activa:{" "}
                {selectedUser.isActive ? "Activa" : "Inactiva"}
              </p>
            </section>
          )}

          {selectedUser && (
            <>
              {selectedRoutine && (
                <p className="routine-warning">
                  Este usuario ya tiene una rutina asignada. Si creas una nueva,
                  reemplazará la anterior.
                </p>
              )}

              <RoutineForm
                key={selectedUser.id}
                exercises={exercises}
                onCreateRoutine={handleRoutineCreate}
              />
            </>
          )}

          {selectedRoutine && (
            <RoutineView
              routine={selectedRoutine}
              onUpdateSessionComment={handleUpdateSessionComment}
              onUpdateExerciseStatus={handleUpdateExerciseStatus}
            />
          )}

          {weeklyLoad && restRecommendation && (
            <WeeklyLoadView
              weeklyLoad={weeklyLoad}
              restRecommendation={restRecommendation}
            />
          )}
        </section>
      </main>
    </>
  );
}

export default App;
