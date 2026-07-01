import { COLORS } from "@/constants";
import React from "react";
import {
	ActivityIndicator,
	ColorValue,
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
	leftIcon?: React.ReactElement<{ color?: ColorValue }>;
	rightIcon?: React.ReactElement<{ color?: ColorValue }>;
	loading?: boolean;
	disabled?: boolean;
	danger?: boolean;
}

export function CustomButton({
	children,
	onPress,
	labelStyle,
	buttonStyle,
	leftIcon,
	rightIcon,
	loading = false,
	disabled = false,
	danger = false,
}: CustomButtonProps) {
	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={onPress}
			style={[
				{
					padding: 12,
					paddingHorizontal: 24,
					backgroundColor: danger
						? COLORS.danger.bg
						: COLORS.accent.default,
					display: "flex",
					flexDirection: "row",
					borderWidth: 1,
					borderColor: danger
						? COLORS.danger.bg
						: COLORS.accent.default,
					gap: 12,
					alignItems: "center",
					justifyContent: "center",
					borderRadius: 8,
					opacity: disabled || loading ? 0.4 : 1,
				},
				buttonStyle,
			]}
			disabled={disabled || loading}
		>
			{loading && <ActivityIndicator color={COLORS.text.white} />}
			{leftIcon &&
				!loading &&
				React.cloneElement(leftIcon, {
					color: danger
						? COLORS.danger.default
						: labelStyle?.color || COLORS.text.white,
				})}
			<CustomText
				style={[
					labelStyle,
					{
						color: danger
							? COLORS.danger.default
							: labelStyle?.color || COLORS.text.white,
					},
				]}
			>
				{children}
			</CustomText>
			{rightIcon &&
				React.cloneElement(rightIcon, {
					color: danger
						? COLORS.danger.default
						: labelStyle?.color || COLORS.text.white,
				})}
		</TouchableOpacity>
	);
}
