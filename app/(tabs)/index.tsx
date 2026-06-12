import { ScrollView, StyleSheet, Text, View } from "react-native";

import { SignOutButton } from "@/components/Auth/LogoutButton";
import { useAuthContext } from "@/hooks/useAuthContext";

export default function HomeScreen() {
	const { profile } = useAuthContext();

	return (
		<ScrollView>
			<Text>What the fuck!</Text>
			<View style={styles.titleContainer}>
				<Text>Welcome!</Text>
			</View>
			<View style={styles.stepContainer}>
				<Text>Username</Text>
				<Text>{profile?.username}</Text>
				<Text>Full name</Text>
				<Text>{profile?.full_name}</Text>
			</View>
			<SignOutButton />
		</ScrollView>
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
