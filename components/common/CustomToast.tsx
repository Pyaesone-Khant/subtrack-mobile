import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import { useWindowDimensions, View } from "react-native";
import { ToastConfigParams, ToastProps } from "react-native-toast-message";
import { CustomText } from "./CustomText";

type Props = {
	type?: "success" | "error" | "warning" | "default";
} & ToastConfigParams<Omit<ToastProps, "type" | "text1">>;

export function CustomToast({ type = "default", ...props }: Props) {
	const { text2 } = props;

	const { width } = useWindowDimensions();

	const color =
		type === "success"
			? COLORS.success.default
			: type === "error"
				? COLORS.danger.default
				: type === "warning"
					? COLORS.warning.default
					: COLORS.accent.default;

	return (
		<View
			style={{
				width: width - 48,
				borderRadius: 8,
				backgroundColor: COLORS.text.white,
				shadowOffset: {
					width: 20,
					height: 20,
				},
				shadowRadius: 20,
				shadowColor: "white",
			}}
		>
			<View
				style={{
					backgroundColor:
						type === "success"
							? COLORS.success.default + "20"
							: type === "error"
								? COLORS.danger.default + "20"
								: type === "warning"
									? COLORS.warning.default + "10"
									: COLORS.accent.default + "20",
					padding: 16,
					flexDirection: "row",
					gap: 16,
					alignItems: "center",
				}}
			>
				<AntDesign
					name={
						type === "success"
							? "check-circle"
							: type === "error"
								? "close-circle"
								: type === "warning"
									? "exclamation-circle"
									: "alert"
					}
					color={color}
					size={32}
				/>
				<View>
					<CustomText
						style={{
							color: color,
							textTransform: "capitalize",
						}}
					>
						{type}
					</CustomText>
					<CustomText
						style={{
							color: color,
							fontSize: 14,
						}}
					>
						{text2}
					</CustomText>
				</View>
			</View>
		</View>
	);
}
