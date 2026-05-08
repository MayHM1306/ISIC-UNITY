import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Recover() {
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

 // 🔹 ENVIAR CÓDIGO
const sendCode = async () => {

  if (!email) {
    alert("Ingresa tu correo");
    return;
  }

  try {

    const res = await fetch(
      "http://192.168.1.68/isic_unity/send_code.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          correo: email,
        }),
      }
    );

    const data = await res.json();

    console.log("SEND CODE:", data);

    if (data.success) {

      alert("Código enviado correctamente");

    } else {

      alert(data.message || "No se pudo enviar el código");
    }

  } catch (error) {

    console.log(error);

    alert("Error de conexión");
  }
};


// 🔹 RECUPERAR CONTRASEÑA
const handleRecover = async () => {

  if (!email || !codigo || !password || !confirmPassword) {

    alert("Completa todos los campos");
    return;
  }

  if (password !== confirmPassword) {

    alert("Las contraseñas no coinciden");
    return;
  }

  try {

    const res = await fetch(
      "http://192.168.1.68/isic_unity/recover.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          correo: email,
          codigo: codigo,
          password: password,
        }),
      }
    );

    const data = await res.json();

    console.log("RECOVER:", data);

    if (data.success) {

      alert("Contraseña actualizada correctamente");

      // limpiar campos
      setCodigo("");
      setPassword("");
      setConfirmPassword("");

    } else {

      alert(data.message || "Error al actualizar contraseña");
    }

  } catch (error) {

    console.log(error);

    alert("Error de conexión");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RECUPERAR CONTRASEÑA</Text>

      <ScrollView contentContainerStyle={styles.card}>
        {/* Email */}
        <Input label="Correo electrónico:" value={email} onChange={setEmail} />

        {/* BOTÓN ENVIAR CÓDIGO */}
        <TouchableOpacity style={styles.button} onPress={sendCode}>
          <Text style={styles.buttonText}>Enviar código</Text>
        </TouchableOpacity>

        {/* Código */}
        <Input
          label="Código de recuperación:"
          value={codigo}
          onChange={setCodigo}
        />

        {/* Nueva contraseña */}
        <Input
          label="Nueva contraseña:"
          secure
          value={password}
          onChange={setPassword}
        />

        {/* Confirmar */}
        <Input
          label="Confirmar contraseña:"
          secure
          value={confirmPassword}
          onChange={setConfirmPassword}
        />

        {/* BOTÓN RECUPERAR */}
        <TouchableOpacity style={styles.button} onPress={handleRecover}>
          <Text style={styles.buttonText}>Cambiar contraseña</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/* 🔹 Input reutilizable */
function Input({ label, value, onChange, secure = false }: any) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={(text) => onChange(text)}
        secureTextEntry={secure}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2e2473",
    paddingTop: 60,
    alignItems: "center",
  },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    width: "90%",
    backgroundColor: "#f2f2f2",
    borderRadius: 20,
    padding: 20,
  },
  label: {
    color: "#2e2473",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#2e2473",
    borderRadius: 25,
    padding: 12,
  },
  button: {
    backgroundColor: "#2e2473",
    padding: 14,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});