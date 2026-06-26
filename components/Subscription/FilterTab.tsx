import { COLORS } from "@/constants";
import { View } from "react-native";
import { CustomButton } from "../common";
const FILTERS = ["all", "active", "expired"] as const;

export type FilterType = (typeof FILTERS)[number];

export function FilterTab({
	filter,
	onChange,
}: {
	filter: FilterType;
	onChange: (filter: FilterType) => void;
}) {
	return (
		<View
			style={{
				flexDirection: "row",
				gap: 8,
				flex: 1,
				paddingHorizontal: 16,
				paddingVertical: 12,
				backgroundColor: COLORS.bg.modalOverlay,
				borderRadius: 12,
				borderWidth: 1,
				borderColor: COLORS.accent.glow,
			}}
		>
			{FILTERS.map((it) => (
				<CustomButton
					key={it}
					onPress={() => onChange(it)}
					labelStyle={{
						textTransform: "capitalize",
						fontSize: 14,
					}}
					buttonStyle={[
						{
							paddingBlock: 8,
							flexGrow: 1,
						},
						it !== filter && {
							backgroundColor: "transparent",
							opacity: 0.75,
						},
					]}
				>
					{it}
				</CustomButton>
			))}
		</View>
	);
}
