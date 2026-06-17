import { ScrollView, StyleSheet, View } from "react-native";

import { SignOutButton } from "@/components/Auth/LogoutButton";
import { Dashboard } from "@/components/Home";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
	return (
		<SafeAreaView
			style={{
				flex: 1,
				paddingBottom: 64,
			}}
		>
			<ScrollView
				contentContainerStyle={{
					flex: 1,
					gap: 20,
				}}
				bounces={false}
			>
				<Dashboard />
				<View
					style={{
						marginTop: "auto",
					}}
				>
					<SignOutButton />
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	titleContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
	},
	stepContainer: {
		gap: 8,
		marginBottom: 8,
	},
	reactLogo: {
		height: 178,
		width: 290,
		bottom: 0,
		left: 0,
		position: "absolute",
	},
});
