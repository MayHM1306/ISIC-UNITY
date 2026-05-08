import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// 🔥 IMPORTANTE
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch("http://192.168.1.68/isic_unity/api_login.php", { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
  correo: username,
  password: password,
})
      });

      const data = await response.json();

      console.log("RESPUESTA COMPLETA:", JSON.stringify(data, null, 2));

      if (data.success === true) {

        // 🔥 GUARDAR USUARIO EN EL CELULAR
        await AsyncStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        // 🔁 Ir al home
        router.replace("/(tabs)");

      } else {
        alert(data.message || "Usuario o contraseña incorrectos");
      }

    } catch (error: any) {
      console.log(error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ISIC UNITY</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Usuario o correo:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa usuario o email"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Contraseña:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => router.push("/recover")}>
          <Text style={styles.forgot}>¿Olvidaste tu contraseña? Clic aquí</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2e2473",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: "white",
    fontSize: 28,
    marginBottom: 30,
    fontWeight: "bold",
  },

  card: {
    width: "85%",
    backgroundColor: "#f2f2f2",
    borderRadius: 20,
    padding: 20,
  },

  label: {
    color: "#2e2473",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#2e2473",
    borderRadius: 25,
    padding: 12,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#2e2473",
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  forgot: {
  color: "#2e2473",
  marginBottom: 15,
  textAlign: "right",
  fontSize: 12,
},

register: {
  marginTop: 15,
  textAlign: "center",
  color: "#2e2473",
},
});