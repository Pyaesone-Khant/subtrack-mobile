import { CustomToast } from "@/components/common/index";
import { SplashScreenController } from "@/components/common/SplashScreenController";
import { COLORS } from "@/constants";
import { queryClient } from "@/constants/query-client";
import { useAuthContext } from "@/hooks/useAuthContext";
import { AuthProvider } from "@/providers/AuthProvider";
import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast, {
	ToastConfigParams,
	ToastProps,
} from "react-native-toast-message";
import "../global.css";

const toastConfig = {
	success: (props: ToastConfigParams<ToastProps>) => (
		<CustomToast {...props} type="success" />
	),

	error: (props: ToastConfigParams<ToastProps>) => (
		<CustomToast {...props} type="error" />
	),

	warning: (props: ToastConfigParams<ToastProps>) => (
		<CustomToast {...props} type="warning" />
	),
};

// Separate RootNavigator so we can access the AuthContext
function RootNavigator() {
	const { isLoggedIn } = useAuthContext();

	return (
		<Stack
			screenOptions={{
				animation: "none",
				contentStyle: {
					backgroundColor: COLORS.bg.primary,
					paddingHorizontal: 20,
				},
			}}
		>
			<Stack.Protected guard={isLoggedIn}>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				<Stack.Screen
					name="reports/detail"
					options={{
						headerShown: false,
						animation: "simple_push",
					}}
				/>
				<Stack.Screen
					name="plans/plan-form"
					options={{
						headerShown: false,
						animation: "simple_push",
					}}
				/>
				<Stack.Screen
					name="expenses/expense-form"
					options={{
						headerShown: false,
						animation: "simple_push",
					}}
				/>
				<Stack.Screen
					name="subscriptions/detail"
					options={{
						headerShown: false,
						animation: "simple_push",
					}}
				/>
				<Stack.Screen
					name="subscriptions/form"
					options={{
						headerShown: false,
						animation: "simple_push",
					}}
				/>
				<Stack.Screen
					name="subscriptions/substitute"
					options={{
						headerShown: false,
						animation: "simple_push",
					}}
				/>
			</Stack.Protected>
			<Stack.Protected guard={!isLoggedIn}>
				<Stack.Screen name="login" options={{ headerShown: false }} />
			</Stack.Protected>
			<Stack.Screen name="+not-found" />
		</Stack>
	);
}

export default function RootLayout() {
	const [fontsLoaded, error] = useFonts({
		"BitcountSingle_Cursive-Light": require("@/assets/fonts/BitcountSingle_Cursive-Light.ttf"),
		"BitcountSingle_Cursive-Medium": require("@/assets/fonts/BitcountSingle_Cursive-Medium.ttf"),
		"BitcountSingle_Cursive-Regular": require("@/assets/fonts/BitcountSingle_Cursive-Regular.ttf"),
	});

	const insets = useSafeAreaInsets();

	if (!fontsLoaded && !error) return <SplashScreenController />;

	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider value={DefaultTheme}>
				<AuthProvider>
					<SplashScreenController />
					<RootNavigator />
					<Toast
						config={toastConfig}
						visibilityTime={2000}
						topOffset={insets.top}
					/>
					<StatusBar style="light" />
				</AuthProvider>
			</ThemeProvider>
		</QueryClientProvider>
	);
}
