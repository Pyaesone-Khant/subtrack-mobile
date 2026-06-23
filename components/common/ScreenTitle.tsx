import { COLORS } from "@/constants";
import { TextProps, View, ViewProps } from "react-native";
import { CustomText } from "./CustomText";

type ScreenTitleProps = {
	title: string;
	ViewProps?: Omit<ViewProps, "children">;
	TextProps?: Omit<TextProps, "children">;
};

export function ScreenTitle({ title, ViewProps, TextProps }: ScreenTitleProps) {
	return (
		<View
			{...ViewProps}
			style={{
				backgroundColor: COLORS.bg.primary,
				paddingBottom: 8,
				...ViewProps?.style,
			}}
		>
			<CustomText
				{...TextProps}
				style={{
					fontSize: 28,
					...TextProps?.style,
				}}
			>
				{title}
			</CustomText>
		</View>
	);
}
