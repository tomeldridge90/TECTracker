import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useWorkoutStore } from "@/store/useWorkoutStore";

export default function WorkoutDetail() {
  const { id } = useLocalSearchParams();
  const workout = useWorkoutStore((s) => s.workouts.find(w => w.id === id));
  const router = useRouter();

  if (!workout) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Workout not found.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white p-4">
      <Pressable onPress={() => router.back()} className="mb-3">
        <Text className="text-blue-600">← Back</Text>
      </Pressable>
      <Text className="text-2xl font-bold">{workout.title}</Text>
      <Text className="text-gray-600 mb-4">
        {new Date(workout.date).toLocaleString()}
      </Text>
      <ScrollView>
        {workout.exercises.map((ex, idx) => (
          <View key={idx} className="border-b border-gray-200 py-3">
            <Text className="font-semibold">{ex.name}</Text>
            {ex.sets.length === 0 ? (
              <Text className="text-gray-500">No sets logged.</Text>
            ) : (
              ex.sets.map((s, i) => (
                <Text key={i} className="text-gray-700">
                  Set {i+1}: {s.reps} reps @ {s.weight}kg
                </Text>
              ))
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
