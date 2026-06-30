import { COLORS } from "@/constants";
import { useGetSubscriptions } from "@/hooks/query-hooks/useSubscription";
import { AntDesign } from "@expo/vector-icons";
import dayjs, { Dayjs } from "dayjs";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { RefreshControl, View } from "react-native";
import {
	CustomText,
	Divider,
	Empty,
	IconButton,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "../common";
import { MonthPicker } from "../Report/MonthPicker";
import { FilterTab, FilterType } from "./FilterTab";
import { SubscriptionTable } from "./SubscriptionTable";

export function Subscriptions() {
	const [selectedMonth, setSelectedMonth] = useState<Dayjs>(dayjs());
	const [filter, setFilter] = useState<FilterType>("all");

	const { data, isLoading, refetch, isRefetching } =
		useGetSubscriptions(selectedMonth);

	const subscriptions = useMemo(() => {
		if (!data) return [];

		switch (filter) {
			case "active":
				return data?.filter((it) =>
					dayjs().isBefore(dayjs(it.end_date)),
				);
			case "expired":
				return data?.filter((it) =>
					dayjs().isAfter(dayjs(it.end_date)),
				);
			default:
				return data;
		}
	}, [data, filter]);

	return (
		<ScreenWrapper
			ScrollViewProps={{
				stickyHeaderHiddenOnScroll: true,
				refreshControl: (
					<RefreshControl
						refreshing={isRefetching}
						onRefresh={refetch}
						tintColor={COLORS.accent.default}
					/>
				),
			}}
		>
			<View
				style={{
					backgroundColor: COLORS.bg.primary,
					paddingBottom: 8,
				}}
			>
				<ScreenTitle
					title="Subscriptions"
					ViewProps={{
						style: {
							paddingBottom: 12,
						},
					}}
					extra={
						<IconButton
							onPress={() => {
								router.push({
									pathname: `/subscriptions/form`,
								});
							}}
							size={10}
							backgroundColor={COLORS.accent.default}
						>
							<AntDesign name="plus" size={18} />
						</IconButton>
					}
				/>
				<View
					style={{
						gap: 20,
						marginBottom: 12,
					}}
				>
					<MonthPicker
						value={selectedMonth}
						onChange={(date) => setSelectedMonth(date)}
					/>
					<Divider />
					<View>
						<CustomText
							style={{
								fontSize: 18,
							}}
						>
							Subscription Breakdown
						</CustomText>
						<CustomText
							style={{
								color: COLORS.text.muted,
								fontSize: 13,
							}}
						>
							Total{" "}
							<CustomText
								style={{
									fontSize: 14,
								}}
							>
								{data?.length || 0}
							</CustomText>{" "}
							subscriptions in{" "}
							<CustomText
								style={{
									fontSize: 14,
								}}
							>
								{dayjs(selectedMonth).format("MMMM")}
							</CustomText>
							{"."}
						</CustomText>
					</View>
					<FilterTab filter={filter} onChange={setFilter} />
				</View>
			</View>

			{isLoading ? (
				<ScreenLoader />
			) : subscriptions.length > 0 ? (
				<SubscriptionTable data={subscriptions as Subscription[]} />
			) : (
				<Empty />
			)}
		</ScreenWrapper>
	);
}
