import { COLORS } from "@/constants";
import { View, ViewProps } from "react-native";

type DividerProps = Omit<ViewProps, "children">;

export function Divider(props: DividerProps) {
	return (
		<View
			{...props}
			style={[
				{
					borderTopWidth: 1,
					borderTopColor: COLORS.accent.glow,
				},
				props.style,
			]}
		/>
	);
}
