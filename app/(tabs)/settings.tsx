import React from "react";
import { View, Text, Pressable } from "react-native";
import { useWorkoutStore } from "@/store/useWorkoutStore";

export default function Settings() {
  const clear = useWorkoutStore((s) => s.clearAll);
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4">Settings</Text>
      <Pressable className="bg-red-600 p-4 rounded-2xl" onPress={clear}>
        <Text className="text-white text-center font-semibold">Clear all data</Text>
      </Pressable>
    </View>
  );
}
