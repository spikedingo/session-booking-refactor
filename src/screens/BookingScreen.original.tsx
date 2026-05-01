/**
 * Original source code provided in the assignment brief.
 * Kept for reference and diff comparison with the refactored version.
 * This file is NOT used anywhere in the app.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";

const mockDates = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const mockSessions = Array.from({ length: 20 }).map((_, i) => ({
  id: `session_${i}`,
  title: `Strength Session ${i}`,
  openSpots: Math.floor(Math.random() * 20),
}));

export default function BookingScreen() {
  const [selectedDate, setSelectedDate] = useState("Mon");
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TouchableOpacity>
        <Text>☰</Text>
      </TouchableOpacity>
      <ScrollView horizontal>
        {mockDates.map((date) => (
          <TouchableOpacity key={date} onPress={() => setSelectedDate(date)}>
            <Text
              style={{
                padding: 12,
                fontWeight: selectedDate === date ? "700" : "400",
              }}
            >
              {date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity>
        <Text>{"<"}</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text>{">"}</Text>
      </TouchableOpacity>
      <FlatList
        data={mockSessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setSelectedSessionId(item.id)}
            style={{
              padding: 16,
              marginVertical: 8,
              borderWidth: selectedSessionId === item.id ? 2 : 1,
            }}
          >
            <Text>{item.title}</Text>
            <Text>{item.openSpots} Open</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
