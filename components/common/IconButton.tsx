import { COLORS } from "@/constants";
import React, { useMemo } from "react";
import {
	ColorValue,
	TouchableOpacity,
	TouchableOpacityProps,
} from "react-native";

type IconButtonProps = {
	children: React.ReactElement<any>;
	size?: number;
	onPress: () => void;
	backgroundColor?: ColorValue;
} & Omit<TouchableOpacityProps, "style" | "onPress">;

export function IconButton({
	children,
	size = 9,
	onPress,
	backgroundColor,
	...props
}: IconButtonProps) {
	const buttonSize = useMemo(() => size * 4, [size]);

	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={onPress}
			style={{
				width: buttonSize,
				height: buttonSize,
				borderRadius: buttonSize,
				backgroundColor: backgroundColor || COLORS.accent.glow,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				opacity: props.disabled ? 0.4 : 1,
			}}
			{...props}
		>
			{React.cloneElement(children, {
				color: COLORS.text.primary,
				size: 16,
				...children.props,
			})}
		</TouchableOpacity>
	);
}
