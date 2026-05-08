import { useRouter } from "expo-router";
import { useEffect } from "react";
import SplashScreen from "../scripts/SplashScreen";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return <SplashScreen />;
}