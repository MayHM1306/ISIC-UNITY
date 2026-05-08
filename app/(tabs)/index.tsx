import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const router = useRouter();
const [nombreCompleto, setNombreCompleto] = useState("");
useEffect(() => {
  const cargarUsuario = async () => {
    const user = await AsyncStorage.getItem("user");

    if (user) {
      const data = JSON.parse(user);

      setNombreCompleto(
        `${data.nombre} ${data.paterno} ${data.materno}`
      );
    }
  };

  cargarUsuario();
}, []);
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/unityIsictransparente.png")}
            style={styles.logo}
          />
         <Text style={styles.welcome}>
  Bienvenido{"\n"}{nombreCompleto}
</Text>
        </View>

        {/* TARJETA EVENTO */}
        <View style={styles.card}>
          <View>
            <Text style={styles.cardSubtitle}>Próximo Evento:</Text>
            <Text style={styles.cardTitle}>Reunión Académica</Text>
            <Text style={styles.cardDate}>27 Marzo - 11:00 am</Text>
          </View>

          <TouchableOpacity
            style={styles.smallButton}
            onPress={() => router.push("/(tabs)/agenda")}
          >
            <Text style={styles.btnText}>Ver Agenda</Text>
          </TouchableOpacity>
        </View>

        {/* GRID */}
        <View style={styles.grid}>
          <MenuButton title="Plan de Academia" icon="📋" />
          <MenuButton title="Comisiones y Actividades" icon="🤝" />
          <MenuButton title="Aprobar actividades" icon="📄" />
          <MenuButton title="Eventos" icon="📅" />
          <MenuButton title="Registro de asistencias" icon="📝" />
          <MenuButton title="Estrategias" icon="⚙️" />
        </View>
      </ScrollView>

      {/* 🔻 MENÚ INFERIOR */}
      <View style={styles.bottomMenu}>
        <MenuItem label="Inicio" icon="🏠" onPress={() => router.replace("/(tabs)")} />
        <MenuItem label="Agenda" icon="📅" onPress={() => router.replace("/(tabs)/agenda")} />
        <MenuItem label="Notif." icon="🔔" onPress={() => router.replace("/(tabs)/mensajes")} />
        <MenuItem label="Perfil" icon="👤" onPress={() => router.replace("/(tabs)/perfil")} />
      </View>
    </View>
  );
}

/* 🔹 BOTÓN GRID */
function MenuButton({ title, icon }: any) {
  return (
    <TouchableOpacity style={styles.menuBtn}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuText}>{title}</Text>
    </TouchableOpacity>
  );
}

/* 🔹 MENÚ INFERIOR */
function MenuItem({ label, icon, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.menuItem}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.menuLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  header: {
    alignItems: "center",
    marginTop: 40,
  },

  logo: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },

  welcome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2e2473",
    textAlign: "center",
    marginTop: 10,
  },

  card: {
    backgroundColor: "#2e2473",
    margin: 20,
    borderRadius: 20,
    padding: 20,
  },

  cardSubtitle: {
    color: "#ddd",
    fontSize: 12,
  },

  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },

  cardDate: {
    color: "white",
    marginTop: 5,
  },

  smallButton: {
    marginTop: 10,
    alignSelf: "flex-end",
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },

  btnText: {
    color: "#2e2473",
    fontWeight: "bold",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  menuBtn: {
    width: "47%",
    backgroundColor: "#2e2473",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    alignItems: "center",
  },

  menuIcon: {
    fontSize: 28,
    marginBottom: 10,
    color: "white",
  },

  menuText: {
    color: "white",
    textAlign: "center",
    fontSize: 12,
  },

  /* 🔻 MENÚ INFERIOR */
  bottomMenu: {
    position: "absolute",
    bottom: 15,
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "#2e2473",
    width: "90%",
    borderRadius: 30,
    justifyContent: "space-around",
    paddingVertical: 12,
  },

  menuItem: {
    alignItems: "center",
  },

  icon: {
    fontSize: 20,
    color: "white",
  },

  menuLabel: {
    color: "white",
    fontSize: 11,
    marginTop: 3,
  },
});