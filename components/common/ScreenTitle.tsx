import { COLORS } from "@/constants";
import { Octicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { TextProps, View, ViewProps } from "react-native";
import { CustomText } from "./CustomText";
import { IconButton } from "./IconButton";

type ScreenTitleProps = {
	title: string;
	hasBackButton?: boolean;
	ViewProps?: Omit<ViewProps, "children">;
	TextProps?: Omit<TextProps, "children">;
};

export function ScreenTitle({
	title,
	hasBackButton = false,
	ViewProps,
	TextProps,
}: ScreenTitleProps) {
	return (
		<View
			{...ViewProps}
			style={[
				{
					backgroundColor: COLORS.bg.primary,
					paddingBottom: 8,
					flexDirection: "row",
					alignItems: "center",
					gap: 16,
				},
				ViewProps?.style,
			]}
		>
			{hasBackButton && (
				<IconButton onPress={router.back} size={10}>
					<Octicons name="chevron-left" size={24} />
				</IconButton>
			)}
			<CustomText
				{...TextProps}
				style={[
					{
						fontSize: 28,
					},
					TextProps?.style,
				]}
			>
				{title}
			</CustomText>
		</View>
	);
}
