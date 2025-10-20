import React from "react";
import { Pressable, Text } from "react-native";

export const ExerciseBubble = ({ name, onRemove }: { name: string; onRemove?: () => void }) => {
  return (
    <Pressable
      onLongPress={onRemove}
      className="bg-black px-4 py-2 rounded-full mr-2 mb-2"
    >
      <Text className="text-white">{name}</Text>
    </Pressable>
  );
};
