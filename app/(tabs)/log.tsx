import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { ExerciseBubble } from "@/components/ExerciseBubble";
import { ExerciseSearchOverlay } from "@/components/ExerciseSearchOverlay";
import { Timer } from "@/components/Timer";
import { useWorkoutStore } from "@/store/useWorkoutStore";
import { useHaptics } from "@/hooks/useHaptics";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Log() {
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [exercises, setExercises] = useState<string[]>([]);
  const addWorkout = useWorkoutStore((s) => s.addWorkout);
  const haptic = useHaptics();

  const saveWorkout = () => {
    if (exercises.length === 0) return;
    addWorkout({
      id: Date.now().toString(),
      title: "Custom Workout",
      date: new Date().toISOString(),
      exercises: exercises.map((name) => ({ name, sets: [] }))
    });
    setExercises([]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
          <Text className="text-2xl font-bold mb-4">Workout Log</Text>
          <Pressable
            className="bg-gray-200 p-4 rounded-2xl mb-4"
            onPress={() => {
              haptic();
              setOverlayVisible(true);
            }}
          >
            <Text className="text-center">Add Exercise</Text>
          </Pressable>

          <View className="flex-row flex-wrap">
            {exercises.map((name) => (
              <ExerciseBubble key={name} name={name} onRemove={() => {
                setExercises(exercises.filter(e => e !== name));
              }} />
            ))}
          </View>

          <Timer />

          <Pressable
            className="bg-black rounded-2xl p-4 mt-6"
            onPress={() => { haptic(); saveWorkout(); }}
          >
            <Text className="text-white text-center font-semibold">Save Workout</Text>
          </Pressable>
        </ScrollView>

        <ExerciseSearchOverlay
          visible={overlayVisible}
          onClose={() => setOverlayVisible(false)}
          onSelect={(exercise) => {
            if (!exercises.includes(exercise)) setExercises([...exercises, exercise]);
            setOverlayVisible(false);
          }}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
