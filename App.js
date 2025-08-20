import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import LinearGradient from "react-native-linear-gradient";

const API_KEY = "b8e7a5612b1e258a66ee32f0f7cf519b"; // ✅ Your key

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch weather from OpenWeatherMap
  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("⚠️ Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
      setError("");
      Keyboard.dismiss();
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("❌ City not found. Try again!");
      } else {
        setError("⚠️ Unable to fetch data. Check your network!");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.container}>
      <Text style={styles.title}>🌦 Weather App</Text>

      {/* 🔹 Search Box */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Enter city name"
          value={city}
          onChangeText={setCity}
          style={styles.input}
        />
        <TouchableOpacity onPress={fetchWeather} style={styles.button}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* 🔹 Error Message */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* 🔹 Loader */}
      {loading && <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />}

      {/* 🔹 Weather Card */}
      {weather && !loading && (
        <View style={styles.card}>
          <Text style={styles.city}>{weather.name}</Text>
          <Image
            source={{
              uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
            }}
            style={styles.icon}
          />
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
          <Text style={styles.desc}>{weather.weather[0].description}</Text>
        </View>
      )}
    </LinearGradient>
  );
};

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#fff",
  },
  searchBox: {
    flexDirection: "row",
    marginBottom: 20,
    width: "100%",
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    marginLeft: 10,
    backgroundColor: "#007AFF",
    borderRadius: 10,
    justifyContent: "center",
    paddingHorizontal: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  error: {
    color: "#ff4444",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
    width: "100%",
    elevation: 5,
    marginTop: 20,
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  icon: {
    width: 100,
    height: 100,
  },
  temp: {
    fontSize: 40,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#222",
  },
  desc: {
    fontSize: 18,
    textTransform: "capitalize",
    color: "#555",
  },
});

export default App;
