import {
	COLORS,
	getPaymentLogoPath,
	getPaymentTagColor,
	PaymentMethodKey,
} from "@/constants";
import { FontAwesome5 } from "@expo/vector-icons";
import { Image } from "expo-image";
import { View } from "react-native";

export function PaymentLogo({
	payment,
	size = 60,
}: {
	payment: PaymentMethodKey;
	size?: number;
}) {
	return (
		<View
			style={{
				width: size,
				height: size,
				aspectRatio: 1 / 1,
				borderWidth: 1,
				borderColor: COLORS.accent.glow,
				backgroundColor: COLORS.accent.light,
				borderRadius: 8,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			{payment === "cash" ? (
				<FontAwesome5
					name="coins"
					size={24}
					color={getPaymentTagColor(payment)}
				/>
			) : (
				<Image
					source={getPaymentLogoPath(payment)}
					style={{
						height: payment === "cbpay" ? size - 8 : size,
						width: size - 8,
						borderRadius: 8,
						aspectRatio: 1 / 1,
					}}
					contentFit="contain"
				/>
			)}
		</View>
	);
}
