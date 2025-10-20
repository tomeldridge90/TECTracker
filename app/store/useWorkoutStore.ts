import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type SetEntry = { reps: number; weight: number };
type Exercise = { name: string; sets: SetEntry[] };
export type Workout = {
  id: string;
  title: string;
  date: string; // ISO
  exercises: Exercise[];
};

type State = {
  workouts: Workout[];
  addWorkout: (w: Workout) => void;
  clearAll: () => void;
};

export const useWorkoutStore = create<State>()(
  persist(
    (set, get) => ({
      workouts: [],
      addWorkout: (w) => set({ workouts: [...get().workouts, w] }),
      clearAll: () => set({ workouts: [] })
    }),
    {
      name: "workout-store",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);
