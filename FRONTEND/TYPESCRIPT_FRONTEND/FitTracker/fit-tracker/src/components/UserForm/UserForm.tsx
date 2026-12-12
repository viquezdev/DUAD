import { useState } from "react";
import type { ExperienceLevel } from "../../types/experienceLevel";
import type { User } from "../../types/user";
import type { MembershipPlan } from "../../types/membership";
import "./UserForm.css";

function isExperienceLevel(value: string): value is ExperienceLevel {
  return (
    value === "begginer" || value === "intermediate" || value === "advanced"
  );
}

function isMembershipPlan(value: string): value is MembershipPlan {
  return value === "Basic" || value === "Premium" || value === "VIP";
}

export function UserForm({ onSubmit }: UserFormProps) {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number>(0);
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceLevel>("beginner");
  const [membershipPlan, setMembershipPlan] = useState<MembershipPlan>("Basic");
  const [startDate, setStartDate] = useState<string>("");
  const [isActive, setIsActive] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  return (
    <div className="user-form">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim() || age <= 0 || !startDate) {
            return;
          }
          onSubmit({
            name,
            age,
            experienceLevel,
            membershipPlan,
            startDate: new Date(startDate),
            isActive,
            email,
          });
          setName("");
          setAge(0);
          setExperienceLevel("beginner");
          setMembershipPlan("Basic");
          setStartDate("");
          setIsActive(true);
          setEmail("");
        }}
      >
        <h2>Registro de perfil de usuario</h2>
        <label htmlFor="user-name">Nombre:</label>
        <input
          type="text"
          id="user-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="age">Edad:</label>
        <input
          type="number"
          id="age"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="experienceLevel">Nivel de experiencia:</label>
        <select
          id="experienceLevel"
          value={experienceLevel}
          onChange={(e) => {
            const newExperienceLevel = e.target.value;
            if (isExperienceLevel(newExperienceLevel)) {
              setExperienceLevel(newExperienceLevel);
            }
          }}
        >
          <option value="beginner">Inicial</option>
          <option value="intermediate">Intermedio</option>
          <option value="advanced">Avanzado</option>
        </select>
        <label htmlFor="membershipPlan">Membresía:</label>
        <select
          id="membershipPlan"
          value={membershipPlan}
          onChange={(e) => {
            const newMembershipPlan = e.target.value;
            if (isMembershipPlan(newMembershipPlan)) {
              setMembershipPlan(newMembershipPlan);
            }
          }}
        >
          <option value="Basic">Basic</option>
          <option value="Premium">Premium</option>
          <option value="VIP">VIP</option>
        </select>

        <label htmlFor="startDate">Fecha:</label>
        <input
          type="date"
          id="startDate"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <label htmlFor="isActive">Activo:</label>
        <input
          type="checkbox"
          id="isActive"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />

        <button type="submit">Registrar perfil</button>
      </form>
    </div>
  );
}

export type UserFormData = Pick<
  User,
  | "name"
  | "age"
  | "experienceLevel"
  | "membershipPlan"
  | "startDate"
  | "isActive"
  | "email"
>;

interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
}

export default UserForm;
