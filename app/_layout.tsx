import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useFonts, Inter_700Bold } from "@expo-google-fonts/inter";
import { StatusBar } from "expo-status-bar";
import { AudioProvider } from "@/contexts/AudioContext";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [appIsReady, setAppIsReady] = useState(false);

	// Load Inter Bold from Google Fonts
	// Note: SF Pro is system font on iOS, we'll use system font fallback
	const [fontsLoaded] = useFonts({
		Inter_700Bold,
	});

	useEffect(() => {
		async function prepare() {
			try {
				// Artificial delay for splash screen demo (remove in production)
				await new Promise((resolve) => setTimeout(resolve, 1000));
			} catch (e) {
				console.warn(e);
			} finally {
				setAppIsReady(true);
			}
		}

		prepare();
	}, []);

	useEffect(() => {
		if (appIsReady && fontsLoaded) {
			SplashScreen.hideAsync();
		}
	}, [appIsReady, fontsLoaded]);

	if (!appIsReady || !fontsLoaded) {
		return null;
	}

	return (
		<AudioProvider>
			<StatusBar style="dark" />
			<Stack
				screenOptions={{
					headerShown: false,
					animation: "fade",
				}}
			>
				<Stack.Screen name="index" />
				<Stack.Screen
					name="interstitial"
					options={{
						animation: "fade",
						gestureEnabled: false,
					}}
				/>
				<Stack.Screen
					name="profile"
					options={{
						animation: "slide_from_right",
					}}
				/>
			</Stack>
		</AudioProvider>
	);
}
