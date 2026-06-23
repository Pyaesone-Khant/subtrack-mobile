import { CustomText } from "@/components/common";
import { COLORS } from "@/constants";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GoogleSignInButton from "./google/GoogleSignInButton";
import { LoginForm } from "./Login/LoginForm";

export function Login() {
	return (
		<SafeAreaView
			style={{
				justifyContent: "center",
				flex: 1,
			}}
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
		</SafeAreaView>
	);
}
