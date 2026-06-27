import { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";

const meals = {
  Breakfast: [
    "Tapsilog",
    "Longsilog",
    "Pandesal & Coffee",
    "Oatmeal",
    "Pancakes",
  ],
  Lunch: [
    "Chicken Adobo",
    "Sinigang",
    "Tinola",
    "Kare-Kare",
    "Fried Chicken",
  ],
  Dinner: [
    "Sisig",
    "Carbonara",
    "Spaghetti",
    "Grilled Fish",
    "Beef Steak",
  ],
  Snack: [
    "Halo-Halo",
    "Turon",
    "French Fries",
    "Burger",
    "Sandwich",
  ],
};

export default function HomeScreen() {
  const [search, setSearch] = useState("");

  const [meal, setMeal] = useState("Tap Suggest Meal");

  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";

    if (hour < 18) return "Good Afternoon 🌤";

    return "Good Evening 🌙";
  }, []);

  const suggestMeal = () => {
    const hour = new Date().getHours();

    let category = meals.Breakfast;

    if (hour >= 11 && hour < 17)
      category = meals.Lunch;

    if (hour >= 17)
      category = meals.Dinner;

    const random =
      category[Math.floor(Math.random() * category.length)];

    setMeal(random);
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.logo}>🍽 AutoMeal</Text>

      <Text style={styles.greeting}>
        {greeting}
      </Text>

      <Text style={styles.subtitle}>
        Never waste time deciding what to eat.
      </Text>

      <TextInput
        placeholder="Search meal..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <View style={styles.card}>

        <Text style={styles.cardTitle}>{"Today's Recommendation"}</Text>

        <Text style={styles.meal}>
          {meal}
        </Text>

        <Pressable
          style={styles.button}
          onPress={suggestMeal}
        >
          <Text style={styles.buttonText}>
            Suggest Meal
          </Text>
        </Pressable>

      </View>

      <Text style={styles.section}>
        Categories
      </Text>

      <View style={styles.row}>

        <View style={styles.category}>
          <Text>🍳</Text>
          <Text>Breakfast</Text>
        </View>

        <View style={styles.category}>
          <Text>🍱</Text>
          <Text>Lunch</Text>
        </View>

      </View>

      <View style={styles.row}>

        <View style={styles.category}>
          <Text>🍝</Text>
          <Text>Dinner</Text>
        </View>

        <View style={styles.category}>
          <Text>🍟</Text>
          <Text>Snack</Text>
        </View>

      </View>

      <Text style={styles.section}>
        Popular Meals
      </Text>

      {Object.values(meals)
        .flat()
        .filter((item) =>
          item
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((item) => (
          <View
            key={item}
            style={styles.foodCard}
          >
            <Text style={styles.food}>
              🍽 {item}
            </Text>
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

  logo: {
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 60,
  },

  greeting: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 8,
  },

  subtitle: {
    color: "gray",
    marginBottom: 20,
  },

  search: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 2,
  },

  card: {
    backgroundColor: "#FF8C42",
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },

  cardTitle: {
    color: "white",
    fontSize: 18,
  },

  meal: {
    fontSize: 30,
    color: "white",
    fontWeight: "bold",
    marginVertical: 15,
  },

  button: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#FF8C42",
    fontWeight: "bold",
    fontSize: 16,
  },

  section: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  category: {
    width: "48%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
    elevation: 2,
  },

  foodCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 1,
  },

  food: {
    fontSize: 18,
  },

});