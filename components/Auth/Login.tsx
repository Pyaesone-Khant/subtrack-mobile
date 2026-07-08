import { CustomText } from "@/components/common";
import { COLORS } from "@/constants";
import { ScrollView, View } from "react-native";
import GoogleSignInButton from "./google/GoogleSignInButton";
import { LoginForm } from "./Login/LoginForm";

export function Login() {
	return (
		<ScrollView
			contentContainerStyle={{
				flex: 1,
				justifyContent: "center",
			}}
			automaticallyAdjustKeyboardInsets
			automaticallyAdjustContentInsets
			showsVerticalScrollIndicator={false}
		>
			<View
				style={{
					width: "100%",
					justifyContent: "center",
					padding: 20,
					gap: 28,
				}}
			>
				<CustomText
					style={{
						fontSize: 40,
						textAlign: "center",
					}}
				>
					SubTrack
				</CustomText>
				<GoogleSignInButton />
				<View
					style={{
						paddingVertical: 8,
						alignItems: "center",
						justifyContent: "center",
						position: "relative",
					}}
				>
					<View
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							height: 1,
							backgroundColor: COLORS.text.secondary,
						}}
					/>
					<CustomText
						style={{
							backgroundColor: COLORS.bg.primary,
							color: COLORS.text.secondary,
							paddingHorizontal: 16,
							fontSize: 12,
						}}
					>
						or sign in with email
					</CustomText>
				</View>
				<LoginForm />
			</View>
		</ScrollView>
	);
}
