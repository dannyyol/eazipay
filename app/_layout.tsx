import * as Font from 'expo-font';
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
        await Font.loadAsync({
          'Switzer-Light': require('../assets/fonts/otf/Switzer-Light.otf'),
          'Switzer-Regular': require('../assets/fonts/otf/Switzer-Regular.otf'),
          'Switzer-Medium': require('../assets/fonts/otf/Switzer-Medium.otf'),
        });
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
      <Stack.Screen name="welcome" options ={{ title: "Welcome", animation: 'fade', animationDuration: 1200}} />
    </Stack>
  )
}
