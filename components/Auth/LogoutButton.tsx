import { supabase } from "@/services/supabase";
import { AntDesign } from "@expo/vector-icons";
import { Alert, TouchableOpacity } from "react-native";
import { CustomText } from "../common";

async function onSignOutButtonPress() {
	const { error } = await supabase.auth.signOut();

	if (error) {
		console.error("Error signing out:", error);
	}
}

export function SignOutButton() {
	const onLogout = () => {
		Alert.alert("Logout ?", "Are you sure you want to logout?", [], {
			userInterfaceStyle: "dark",
		});
	};

	return (
		<TouchableOpacity
			onPress={onSignOutButtonPress}
			className="bg-text-white flex flex-row gap-4 items-center justify-center p-4 rounded-md"
		>
			<AntDesign name="logout" size={18} />
			<CustomText className="text-bg-primary text-lg">
				Sign Out
			</CustomText>
		</TouchableOpacity>
	);
}
