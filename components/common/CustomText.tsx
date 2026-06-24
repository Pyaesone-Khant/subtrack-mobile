import { COLORS } from "@/constants";
import { Text, TextProps } from "react-native";

type CustomTextProps = {
	children: React.ReactNode;
} & Omit<TextProps, "children">;

export function CustomText({ children, ...props }: CustomTextProps) {
	return (
		<Text
			{...props}
			style={[
				{
					fontFamily: "BitcountSingle_Cursive-Medium",
					fontSize: 16,
					color: COLORS.text.white,
				},
				props.style,
			]}
		>
			{children}
		</Text>
	);
}
