import React from "react";
import { View, Text } from "react-native";

type Props = {
  tasks: string[];
};

export default function ToDoList({ tasks }: Props) {
  return (
    <View>
      {tasks.map((task, index) => (
        <Text key={index} style={{ fontSize: 18, marginBottom: 10 }}>
          • {task}
        </Text>
      ))}
    </View>
  );
}