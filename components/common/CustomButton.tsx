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
}: CustomButtonProps) {
	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={onPress}
			style={{
				padding: 12,
				paddingHorizontal: 24,
				backgroundColor: COLORS.accent.default,
				display: "flex",
				flexDirection: "row",
				borderWidth: 1,
				borderColor: COLORS.accent.default,
				gap: 8,
				alignItems: "center",
				justifyContent: "center",
				borderRadius: 8,
				opacity: disabled ? 0.4 : 1,
				...buttonStyle,
			}}
			disabled={disabled || loading}
		>
			{loading && <ActivityIndicator color={COLORS.text.white} />}
			{leftIcon &&
				!loading &&
				React.cloneElement(leftIcon, {
					color: labelStyle?.color || COLORS.text.white,
				})}
			<CustomText
				style={{
					...labelStyle,
					color: loading
						? COLORS.text.secondary
						: labelStyle?.color || COLORS.text.white,
				}}
			>
				{children}
			</CustomText>
			{rightIcon &&
				React.cloneElement(rightIcon, {
					color: labelStyle?.color || COLORS.text.white,
				})}
		</TouchableOpacity>
	);
}
