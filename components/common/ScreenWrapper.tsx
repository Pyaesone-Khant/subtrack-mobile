import { ScrollView, ScrollViewProps } from "react-native";
import {
	SafeAreaView,
	SafeAreaViewProps,
} from "react-native-safe-area-context";

export function ScreenWrapper({
	children,
	ScrollViewProps,
	SafeAreaViewProps,
	bottomStickyItem,
}: {
	children: React.ReactNode;
	ScrollViewProps?: Omit<
		ScrollViewProps,
		"children" | "showsVerticalScrollIndicator" | "stickyHeaderIndices"
	>;
	SafeAreaViewProps?: Omit<SafeAreaViewProps, "children">;
	bottomStickyItem?: React.ReactNode;
}) {
	return (
		<SafeAreaView
			{...SafeAreaViewProps}
			style={{
				flex: 1,
				paddingBottom: 64,
				...SafeAreaViewProps?.style,
			}}
		>
			<ScrollView
				{...ScrollViewProps}
				stickyHeaderIndices={[0]} // always make Screen Title Sticky
				contentContainerStyle={{
					flexGrow: 1,
					paddingBottom: 16,
					...ScrollViewProps?.contentContainerStyle,
				}}
				showsVerticalScrollIndicator={false}
			>
				{children}
			</ScrollView>
			{bottomStickyItem ? bottomStickyItem : null}
		</SafeAreaView>
	);
}
