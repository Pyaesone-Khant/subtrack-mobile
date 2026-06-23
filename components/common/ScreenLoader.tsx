import { COLORS } from "@/constants";
import { ActivityIndicator } from "react-native";

export function ScreenLoader() {
	return (
		<ActivityIndicator
			style={{
				flex: 1,
			}}
			color={COLORS.accent.default}
			size={"large"}
		/>
	);
}
