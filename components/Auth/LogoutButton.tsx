import {
	CustomButton,
	CustomModal,
	CustomText,
	IconButton,
} from "@/components/common";
import { COLORS } from "@/constants";
import { supabase } from "@/services/supabase";
import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { View } from "react-native";

export function SignOutButton() {
	const [opened, setOpened] = useState(false);
	const [loading, setLoading] = useState(false);

	async function onSignOutButtonPress() {
		setLoading(true);
		try {
			const { error } = await supabase.auth.signOut();

			if (error) {
				console.error("Error signing out:", error);
			}
		} catch (error) {
			console.log(error);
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
			<CustomModal visible={opened}>
				<View
					style={{
						backgroundColor: COLORS.bg.card,
						padding: 20,
						width: "100%",
						borderRadius: 20,
						shadowOffset: {
							width: 2,
							height: 2,
						},
						shadowColor: COLORS.accent.hover,
						shadowOpacity: 0.2,
						shadowRadius: 12,
					}}
				>
					<View
						style={{
							gap: 12,
						}}
					>
						<View
							style={{
								flexDirection: "row",
								justifyContent: "space-between",
								alignItems: "center",
							}}
						>
							<CustomText
								style={{
									fontSize: 24,
								}}
							>
								Logout?
							</CustomText>
							<IconButton onPress={() => setOpened(false)}>
								<AntDesign name="close" />
							</IconButton>
						</View>
						<CustomText>
							Are you sure you want to logout?
						</CustomText>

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
				</View>
			</CustomModal>
		</>
	);
}
