import React from "react";
import { Pressable, Text, View } from "react-native";

export type WorkoutSummary = {
  id: string;
  title: string;
  date: string;
};

export const WorkoutCard = ({ workout, onPress }: { workout: WorkoutSummary, onPress: () => void }) => {
  const when = new Date(workout.date);
  const dateText = when.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  return (
    <Pressable onPress={onPress} className="rounded-2xl p-4 bg-gray-100 mb-3">
      <View className="flex-row justify-between items-center">
        <Text className="text-lg font-semibold">{workout.title}</Text>
        <Text className="text-gray-600">{dateText}</Text>
      </View>
    </Pressable>
  );
};
