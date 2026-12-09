import type { ExerciseSearchFilters } from "./exerciseSearchFilters";

export interface SearchHistory {
  filters: ExerciseSearchFilters;
  date: string;
  validCount: number;
  invalidCount: number;
  compatibleCount: number;
  incompatibleCount: number;
}
