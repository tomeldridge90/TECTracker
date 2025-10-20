import React from "react";
import { Modal, View, TextInput, FlatList, Text, Pressable } from "react-native";
import Fuse from "fuse.js";

const EXERCISES = [
  "Bench Press","Incline Bench","Dumbbell Bench","Push Up",
  "Squat","Front Squat","Leg Press","Lunge",
  "Deadlift","Romanian Deadlift","Hip Thrust",
  "Overhead Press","Arnold Press","Lateral Raise",
  "Barbell Row","Dumbbell Row","Pull Up","Lat Pulldown",
  "Bicep Curl","Hammer Curl","Tricep Pushdown","Skullcrusher",
  "Calf Raise","Crunch","Hanging Leg Raise","Plank"
];

const fuse = new Fuse(EXERCISES.map(e => ({ name: e })), { keys: ['name'], threshold: 0.4 });

export const ExerciseSearchOverlay = ({
  visible,
  onClose,
  onSelect
}: {
  visible: boolean;
  onClose: () => void;
  onSelect: (e: string) => void;
}) => {
  const [query, setQuery] = React.useState("");

  const results = query
    ? fuse.search(query).map(r => r.item.name)
    : EXERCISES;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-white p-4">
        <TextInput
          placeholder="Search exercises (long-press bubble to remove)"
          value={query}
          onChangeText={setQuery}
          className="border p-3 rounded-2xl mb-4"
          autoFocus
        />
        <FlatList
          data={results}
          keyExtractor={(item) => item}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable
              className="p-3 border-b"
              onPress={() => onSelect(item)}
            >
              <Text>{item}</Text>
            </Pressable>
          )}
        />
        <Pressable
          className="bg-black rounded-2xl p-4 mt-4"
          onPress={onClose}
        >
          <Text className="text-white text-center font-semibold">Close</Text>
        </Pressable>
      </View>
    </Modal>
  );
};
