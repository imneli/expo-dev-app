import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, TextInput } from "react-native";

interface Credentials {
  user: string;
  pass: string;
}

export default function HomeScreen() {
  const user = "Admin";
  const pass = "1234";

  const [credentials, setCredentials] = useState<Credentials>({
    user: "",
    pass: "",
  });

  const router = useRouter();

  const handleChange = (name: keyof Credentials, value: string) => {
    setCredentials({
      ...credentials,
      [name]: value,
    });
  };

  const handleLogin = () => {
    if (credentials.user === user && credentials.pass === pass) {
      router.push("/camera");
    } else {
      alert("Login Falhou. Tente novamente");
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Login</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Hello, </ThemedText>

        <TextInput
          style={styles.input}
          placeholder="User"
          value={credentials.user}
          onChangeText={(value) => handleChange("user", value)}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={credentials.pass}
          onChangeText={(value) => handleChange("pass", value)}
        />

        <Button title="Log in" onPress={handleLogin} />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  stepContainer: {
    gap: 8,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    borderColor: "#eee",
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
