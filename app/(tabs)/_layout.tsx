import { Stack } from "expo-router";
import React from "react";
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
		<Stack
			screenOptions={{
				contentStyle: {
					backgroundColor: 'transparent',
				}
			}}
		>
			<Stack.Screen name="index" options={{ headerShown: false }} />
		</Stack>
	);
}
