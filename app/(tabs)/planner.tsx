import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Planner() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📅 Weekly Meal Planner</Text>

      {[
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ].map((day) => (
        <View key={day} style={styles.card}>
          <Text style={styles.day}>{day}</Text>

          <Text>🍳 Breakfast</Text>
          <Text>🍱 Lunch</Text>
          <Text>🍝 Dinner</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 60,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },

  day: {
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 10,
  },
});