import React, { useState, useEffect } from "react";
import { View, Text, Pressable } from "react-native";

export const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer: any;
    if (running) {
      timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const format = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <View className="items-center mt-6">
      <Text className="text-3xl font-mono mb-2">{format(seconds)}</Text>
      <Pressable
        onPress={() => setRunning((r) => !r)}
        className="bg-black rounded-2xl p-4"
      >
        <Text className="text-white font-semibold">
          {running ? "Pause" : "Start"}
        </Text>
      </Pressable>
    </View>
  );
};
