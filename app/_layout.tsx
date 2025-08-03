import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from "react";
import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // We will have assets here
      } catch (error) {
        console.warn("Error loading assets: ", error)
      } finally {
        setIsReady(true)
        await SplashScreen.hideAsync();
      }
    }
    prepare()
  }, [])
  
  if (!isReady) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="launch" options = {{ title: "Launch"}} />
      <Stack.Screen name="index" options ={{ title: "Index"}} />
      <Stack.Screen name="welcome" options ={{ title: "Welcome"}} />
    </Stack>
  )
}
