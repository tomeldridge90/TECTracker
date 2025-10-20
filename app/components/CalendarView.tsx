import React from "react";
import { View, Text, Pressable } from "react-native";
import { useWorkoutStore } from "@/store/useWorkoutStore";
import { useRouter } from "expo-router";

function groupByDate<T extends { date: string }>(items: T[]) {
  const m = new Map<string, T[]>();
  for (const it of items) {
    const d = new Date(it.date).toDateString();
    m.set(d, [...(m.get(d) || []), it]);
  }
  return Array.from(m.entries()).sort((a,b)=> new Date(a[0]).getTime() - new Date(b[0]).getTime());
}

export default function CalendarView() {
  const workouts = useWorkoutStore((s)=>s.workouts);
  const router = useRouter();
  const groups = groupByDate(workouts);

  if (groups.length === 0) {
    return <Text className="text-gray-500">No workouts yet.</Text>;
  }

  return (
    <View>
      {groups.map(([date, ws]) => (
        <View key={date} className="mb-4">
          <Text className="text-lg font-semibold mb-2">{date}</Text>
          {ws.map(w => (
            <Pressable
              key={w.id}
              onPress={() => router.push({ pathname: "/workout/[id]", params: { id: w.id } })}
              className="p-3 rounded-2xl bg-gray-100 mb-2"
            >
              <Text className="font-medium">{w.title}</Text>
              <Text className="text-gray-600">{new Date(w.date).toLocaleTimeString()}</Text>
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}
