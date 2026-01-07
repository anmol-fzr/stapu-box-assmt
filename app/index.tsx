import { Redirect } from "expo-router";
import { useUserStore } from "@/store/store";
import { customFontsToLoad } from "@/lib/typography";
import { useFonts } from "@expo-google-fonts/plus-jakarta-sans";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function Index() {
  const [areFontsLoaded, fontLoadError] = useFonts(customFontsToLoad);

  const isAuthenticated = useUserStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (areFontsLoaded || fontLoadError) {
      SplashScreen.hideAsync();
    }
  }, [areFontsLoaded, fontLoadError]);

  if (!areFontsLoaded && !fontLoadError) {
    return null;
  }

  if (isAuthenticated) {
    return <Redirect href="/onboarding/summary" />;
  }

  return <Redirect href="/auth/login" />;
}
