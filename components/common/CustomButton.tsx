import { COLORS } from "@/constants";
import {
	ActivityIndicator,
	TextStyle,
	TouchableOpacity,
	TouchableOpacityProps,
} from "react-native";
import { CustomText } from "./CustomText";

interface CustomButtonProps {
	children: React.ReactNode;
	onPress: () => void;
	labelStyle?: TextStyle;
	buttonStyle?: TouchableOpacityProps["style"];
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
	loading?: boolean;
}

export function CustomButton({
	children,
	onPress,
	labelStyle,
	buttonStyle,
	leftIcon,
	rightIcon,
	loading = false,
}: CustomButtonProps) {
	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={onPress}
			style={{
				padding: 12,
				backgroundColor: COLORS.accent.glow,
				display: "flex",
				flexDirection: "row",
				gap: 8,
				alignItems: "center",
				justifyContent: "center",
				borderRadius: 8,
				...buttonStyle,
			}}
			disabled={loading}
		>
			{loading && <ActivityIndicator color={COLORS.accent.default} />}
			{leftIcon && !loading && leftIcon}
			<CustomText
				style={{
					...labelStyle,
					color: loading
						? COLORS.text.muted
						: labelStyle?.color || COLORS.text.white,
				}}
			>
				{children}
			</CustomText>
			{rightIcon && rightIcon}
		</TouchableOpacity>
	);
}
