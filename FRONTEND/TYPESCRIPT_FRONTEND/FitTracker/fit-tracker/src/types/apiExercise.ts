export interface ApiExercise {
  name: string;
  type: string;
  muscle: string;
  difficulty: string;
  instructions: string;
  equipments: string[];
  safety_info?: string;
}
