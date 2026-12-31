import type { RoutineId } from "./routineId";
import type { UserId } from "./userId";
import type { CompleteProfile } from "./completeProfile";

export interface User extends CompleteProfile {
  id: UserId;
  routineId?: RoutineId;
}
