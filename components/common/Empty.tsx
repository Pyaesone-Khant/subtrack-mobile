import { COLORS } from "@/constants";
import { View } from "react-native";
import { CustomText } from "./CustomText";

export function Empty({ message = "No Data Found!" }: { message?: string }) {
	return (
		<View
			style={{
				flexGrow: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<CustomText
				style={{
					color: COLORS.text.secondary,
				}}
			>
				{message}
			</CustomText>
		</View>
	);
}
