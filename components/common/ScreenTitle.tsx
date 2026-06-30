import { COLORS } from "@/constants";
import { Octicons } from "@expo/vector-icons";
import { RoutePath, router } from "expo-router";
import { TextProps, View, ViewProps } from "react-native";
import { CustomText } from "./CustomText";
import { IconButton } from "./IconButton";

type ScreenTitleProps = {
	title: string;
	hasBackButton?: boolean;
	ViewProps?: Omit<ViewProps, "children">;
	TextProps?: Omit<TextProps, "children">;
	extra?: React.ReactElement<any>;
	backTo?: RoutePath;
};

export function ScreenTitle({
	title,
	hasBackButton = false,
	ViewProps,
	TextProps,
	extra,
	backTo,
}: ScreenTitleProps) {
	return (
		<View
			{...ViewProps}
			style={[
				{
					backgroundColor: COLORS.bg.primary,
					paddingBottom: 16,
					flexDirection: "row",
					alignItems: "center",
					gap: 12,
				},
				ViewProps?.style,
			]}
		>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					gap: 16,
					flex: 1,
				}}
			>
				{hasBackButton && (
					<IconButton
						onPress={
							backTo ? () => router.replace(backTo) : router.back
						}
						size={10}
					>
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

			{extra && extra}
		</View>
	);
}
