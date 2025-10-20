import React from "react";
import { View, Text } from "react-native";
import CalendarView from "@/components/CalendarView";

export default function CalendarTab() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4">Calendar</Text>
      <CalendarView />
    </View>
  );
}
