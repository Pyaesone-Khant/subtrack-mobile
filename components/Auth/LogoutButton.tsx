import { CustomButton, CustomModal, CustomText } from "@/components/common";
import { COLORS } from "@/constants";
import { supabase } from "@/services/supabase";
import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";

export function SignOutButton() {
	const [opened, setOpened] = useState(false);
	const [loading, setLoading] = useState(false);

	async function onSignOutButtonPress() {
		setLoading(true);
		try {
			const { error } = await supabase.auth.signOut();

			if (error) {
				Toast.show({
					type: "error",
					text2: error?.message || "Logout Failed!",
				});
			}
		} catch (_) {
			Toast.show({
				type: "error",
				text2: "Logout Failed!",
			});
		} finally {
			setLoading(false);
		}
	}

	return (
		<>
			<CustomButton
				onPress={() => setOpened(true)}
				leftIcon={
					<AntDesign
						name="logout"
						size={16}
						style={{
							color: COLORS.text.white,
						}}
					/>
				}
			>
				Logout
			</CustomButton>
			<CustomModal
				visible={opened}
				title="Logout"
				onClose={() => setOpened(false)}
			>
				<View
					style={{
						gap: 12,
						paddingTop: 20,
					}}
				>
					<CustomText>Are you sure you want to logout?</CustomText>
					<View
						style={{
							flexDirection: "row",
							gap: 12,
							marginTop: 12,
							justifyContent: "flex-end",
						}}
					>
						<CustomButton
							buttonStyle={{
								backgroundColor: "transparent",
								paddingBlock: 8,
							}}
							labelStyle={{
								color: COLORS.accent.default,
							}}
							onPress={() => setOpened(false)}
							disabled={loading}
						>
							Cancel
						</CustomButton>
						<CustomButton
							buttonStyle={{
								paddingBlock: 8,
							}}
							onPress={onSignOutButtonPress}
							loading={loading}
						>
							Logout
						</CustomButton>
					</View>
				</View>
			</CustomModal>
		</>
	);
}
