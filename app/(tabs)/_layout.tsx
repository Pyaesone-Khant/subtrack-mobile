import { TabBar } from "@/components/common";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { ActivityIndicator, View } from "react-native";

export function SuspenseFallback() {
	return (
		<View
			style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
		>
			<ActivityIndicator size="large" />
		</View>
	);
}

export default function RootLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				sceneStyle: {
					backgroundColor: "transparent",
				},
				animation: "fade",
			}}
			tabBar={(props) => <TabBar {...props} />}
		>
			<Tabs.Screen
				name="index"
				options={{
					tabBarIcon: ({ color, focused, size }) => (
						<Ionicons
							name={focused ? "grid" : "grid-outline"}
							color={color}
							size={size}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="subscriptions"
				options={{
					tabBarIcon: ({ color, focused, size }) => (
						<Ionicons
							name={
								focused
									? "file-tray-full"
									: "file-tray-full-outline"
							}
							color={color}
							size={size}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="reports"
				options={{
					tabBarIcon: ({ color, focused, size }) => (
						<Ionicons
							name={focused ? "pie-chart" : "pie-chart-outline"}
							color={color}
							size={size}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="expenses"
				options={{
					tabBarIcon: ({ color, focused, size }) => (
						<Ionicons
							name={focused ? "wallet" : "wallet-outline"}
							color={color}
							size={size}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="plans"
				options={{
					tabBarIcon: ({ color, focused, size }) => (
						<Ionicons
							name={focused ? "cash" : "cash-outline"}
							color={color}
							size={size}
						/>
					),
				}}
			/>
		</Tabs>
	);
}

// const screenOptions={{
// 				headerShown: false,
// 				tabBarActiveTintColor: COLORS.accent.default,
// 				tabBarInactiveTintColor: COLORS.text.muted,
// 				tabBarStyle: {
// 					position: "absolute",
// 					borderTopColor: COLORS.border.default,
// 					borderTopWidth: StyleSheet.hairlineWidth,
// 					elevation: 0,
// 					backgroundColor: "transparent",
// 				},
// 				tabBarBackground: () => (
// 					<BlurView
// 						tint="dark"
// 						intensity={80}
// 						style={StyleSheet.absoluteFill}
// 					/>
// 				),
// 				tabBarLabelStyle: {
// 					fontSize: 10,
// 					fontWeight: "500",
// 					marginBottom: Platform.OS === "ios" ? 0 : 4,
// 				},
// 				tabBarIconStyle: {
// 					marginTop: 4,
// 				},
// 			}}
