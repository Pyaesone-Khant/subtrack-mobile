import { COLORS } from "@/constants";
import React, { useMemo } from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";

type IconButtonProps = {
	children: React.ReactElement<any>;
	size?: number;
	onPress: () => void;
} & Omit<TouchableOpacityProps, "style" | "onPress">;

export function IconButton({
	children,
	size = 9,
	onPress,
	...props
}: IconButtonProps) {
	const buttonSize = useMemo(() => size * 4, [size]);

	return (
		<TouchableOpacity
			onPress={onPress}
			style={{
				width: buttonSize,
				height: buttonSize,
				borderRadius: buttonSize,
				backgroundColor: COLORS.accent.glow,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
			}}
			{...props}
		>
			{React.cloneElement(children, {
				color: COLORS.text.primary,
				style: [children.props.style, { color: COLORS.text.primary }],
				size: 16,
			})}
		</TouchableOpacity>
	);
}
