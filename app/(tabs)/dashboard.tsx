import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Link, useRouter } from "expo-router";
import { WorkoutCard } from "@/components/WorkoutCard";
import { useWorkoutStore } from "@/store/useWorkoutStore";
import { useHaptics } from "@/hooks/useHaptics";

export default function Dashboard() {
  const workouts = useWorkoutStore((s) => s.workouts);
  const router = useRouter();
  const haptic = useHaptics();

  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-2">Dashboard</Text>
      <Text className="text-gray-600 mb-4">Recent workouts</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {workouts.slice().reverse().map((w) => (
          <WorkoutCard
            key={w.id}
            workout={w}
            onPress={() => {
              haptic();
              router.push({ pathname: "/workout/[id]", params: { id: w.id } });
            }}
          />
        ))}
        {workouts.length === 0 && (
          <Text className="text-gray-500">No workouts yet. Create one on the Log tab.</Text>
        )}
      </ScrollView>
    </View>
  );
}
