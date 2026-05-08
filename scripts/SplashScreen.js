import React, { useEffect } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 1200 });
    scale.value = withTiming(1, { duration: 1200 });
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      {/* Estrellas fugaces */}
      <ShootingStar delay={0} startY={100} />
      <ShootingStar delay={800} startY={250} />
      <ShootingStar delay={1600} startY={400} />

      {/* Logo */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <Image
          source={require("../assets/images/unityIsictransparente.png")}
          style={styles.logo}
        />
      </Animated.View>
    </View>
  );
}

function ShootingStar({ delay, startY }) {
  const translateX = useSharedValue(-100);
  const translateY = useSharedValue(startY);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateX.value = withDelay(
      delay,
      withRepeat(
        withTiming(width + 100, { duration: 2000 }),
        -1,
        false
      )
    );

    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(startY + 100, { duration: 2000 }),
        -1,
        false
      )
    );

    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 300 }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    position: "absolute",
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: "25deg" },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.starContainer, animatedStyle]}>
      <View style={styles.starHead} />
      <View style={styles.starTail} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#d9e1f2",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    alignItems: "center",
  },

  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
  },

  starContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  starHead: {
    width: 6,
    height: 6,
    backgroundColor: "white",
    borderRadius: 3,
  },

  starTail: {
    width: 40,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.5)",
    marginLeft: 2,
    borderRadius: 2,
  },
});




