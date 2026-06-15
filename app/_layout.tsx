import { SplashScreenController } from "@/components/common/SplashScreenController";
import { useAuthContext } from "@/hooks/useAuthContext";
import { AuthProvider } from "@/providers/AuthProvider";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "../global.css";

// Separate RootNavigator so we can access the AuthContext
function RootNavigator() {
	const { isLoggedIn } = useAuthContext();

	return (
		<Stack
			screenOptions={{
				animation: "none",
			}}
		>
			<Stack.Protected guard={isLoggedIn}>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
			</Stack.Protected>
			<Stack.Protected guard={!isLoggedIn}>
				<Stack.Screen name="login" options={{ headerShown: false }} />
			</Stack.Protected>
			<Stack.Screen name="+not-found" />
		</Stack>
	);
}

export default function RootLayout() {
	return (
		<ThemeProvider value={DefaultTheme}>
			<AuthProvider>
				<SplashScreenController />
				<RootNavigator />
				<StatusBar style="dark" />
			</AuthProvider>
		</ThemeProvider>
	);
}
