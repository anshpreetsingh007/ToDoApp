import React, { useState } from "react";
import { View, Text } from "react-native";
import ToDoList from "../../components/ToDoList";

export default function HomeScreen() {
  const [tasks] = useState<string[]>(["Do laundry", "Go to gym", "Walk dog"]);

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 60 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>My To-Do List</Text>
      <ToDoList tasks={tasks} />
    </View>
  );
}