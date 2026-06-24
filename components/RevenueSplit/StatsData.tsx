import { COLORS } from "@/constants";
import React from "react";
import { View } from "react-native";
import { CustomText } from "../common";

const formatLabel = (key: string) => {
	const words = key
		.split("_")
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1));
	return words.join(" ");
};

export const StatsData = ({
	label,
	value,
	idx,
	lastIdx,
}: {
	label: string;
	value: string | React.ReactNode;
	idx: number;
	lastIdx: number;
}) => {
	return (
		<View
			style={[
				{
					flexDirection: "row",
					borderWidth: 1,
					borderColor: COLORS.accent.glow,
					overflow: "hidden",
				},
				idx !== 0 ? { borderTopWidth: 0 } : {},
				idx === 0 // first index
					? {
							borderTopLeftRadius: 8,
							borderTopRightRadius: 8,
						}
					: idx === lastIdx // last index
						? {
								borderBottomLeftRadius: 8,
								borderBottomRightRadius: 8,
							}
						: {},
			]}
		>
			<View
				style={{
					width: "60%",
					backgroundColor: COLORS.bg.modalOverlay,
					borderRightWidth: 1,
					borderRightColor: COLORS.accent.glow,
					borderTopLeftRadius: idx === 0 ? 8 : 0,
					borderBottomLeftRadius: idx === lastIdx ? 8 : 0,
					justifyContent: "center",
					paddingHorizontal: 12,
					paddingBlock: 20,
				}}
			>
				<CustomText
					style={{
						color: COLORS.text.secondary,
					}}
				>
					{formatLabel(label)}
				</CustomText>
			</View>

			{/* checking if the type of 'value' is React Node or not. */}
			{React.isValidElement(value) ? (
				value
			) : (
				<CustomText
					style={{
						color: COLORS.accent.default,
						paddingHorizontal: 12,
						paddingBlock: 20,
						textAlign: "right",
						flex: 1,
					}}
				>
					{value}
				</CustomText>
			)}
		</View>
	);
};
