import { COLORS } from "@/constants";
import { BottomTabBarProps } from "expo-router/build/react-navigation/bottom-tabs";
import { useEffect, useState } from "react";
import {
	LayoutChangeEvent,
	TouchableOpacity,
	useWindowDimensions,
	View,
} from "react-native";
import Animated, {
	useAnimatedStyle,
	useSharedValue,
	withSpring,
} from "react-native-reanimated";

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
	const { width: dimensionWidth } = useWindowDimensions();

	const [dimensions, setDimensions] = useState({ height: 20, width: 200 });

	const buttonWidth = dimensions.width / state.routes.length;

	const onTabBarLayout = (e: LayoutChangeEvent) => {
		setDimensions({
			height: e.nativeEvent.layout.height,
			width: e.nativeEvent.layout.width,
		});
	};

	const tabPositionX = useSharedValue(0);

	useEffect(() => {
		tabPositionX.value = withSpring(buttonWidth * state.index, {
			duration: 3,
		} as any);
	}, [state.index, buttonWidth, tabPositionX]);

	const animatedStyle = useAnimatedStyle(() => {
		return {
			transform: [{ translateX: tabPositionX.value }],
		};
	});

	return (
		<View
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<View
				onLayout={onTabBarLayout}
				style={{
					position: "absolute",
					flexDirection: "row",
					backgroundColor: COLORS.accent.light,
					marginBottom: 16,
					borderRadius: 36,
					alignItems: "center",
					bottom: 0,
					shadowColor: "white",
					shadowOffset: { width: 0, height: 10 },
					shadowRadius: 12,
				}}
			>
				<Animated.View
					style={[
						animatedStyle,
						{
							position: "absolute",
							backgroundColor: COLORS.accent.default,
							borderRadius: 48,
							marginHorizontal: 8,
							height: dimensions.height - 16,
							width: buttonWidth - 16,
						},
					]}
				/>

				{state.routes.map((route, index) => {
					const { options } = descriptors[route.key];

					const isFocused = state.index === index;

					const TabBarIcon = options?.tabBarIcon;

					const onPress = () => {
						tabPositionX.value = withSpring(buttonWidth * index, {
							duration: 3,
						});

						const event = navigation.emit({
							type: "tabPress",
							target: route.key,
							canPreventDefault: true,
						});

						if (!isFocused && !event.defaultPrevented) {
							navigation.navigate(route.name, route.params);
						}
					};

					const onLongPress = () => {
						navigation.emit({
							type: "tabLongPress",
							target: route.key,
						});
					};

					return (
						<TouchableOpacity
							key={route.key}
							accessibilityState={
								isFocused ? { selected: true } : {}
							}
							accessibilityLabel={
								options.tabBarAccessibilityLabel
							}
							testID={options.tabBarButtonTestID}
							onPress={onPress}
							onLongPress={onLongPress}
							style={{
								height: dimensionWidth / 5 - 12,
								width: dimensionWidth / 5 - 12,
								aspectRatio: 1 / 1,
								justifyContent: "center",
								alignItems: "center",
							}}
						>
							{TabBarIcon &&
								TabBarIcon({
									focused: isFocused,
									color: isFocused
										? COLORS.text.primary
										: COLORS.accent.hover,
									size: 24,
								})}
						</TouchableOpacity>
					);
				})}
			</View>
		</View>
	);
}
