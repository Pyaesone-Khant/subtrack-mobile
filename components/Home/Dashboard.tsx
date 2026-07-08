import {
	CustomText,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "@/components/common";
import { COLORS } from "@/constants";
import {
	getPaymentBgColor,
	getPaymentLabel,
	getPaymentTagColor,
} from "@/constants/payments";
import { useGetMonthlyReports } from "@/hooks/query-hooks/useReport";
import { supabase } from "@/services/supabase";
import { numberFormatter } from "@/utils/numberFormatter";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { RefreshControl, Text, View } from "react-native";
import { SignOutButton } from "../Auth/LogoutButton";
import { YearlyReport } from "../Report/YearlyReport";

export function Dashboard() {
	const {
		data,
		isLoading,
		refetch: refetchDBStats,
		isRefetching: isDBStatsRefetching,
	} = useQuery({
		queryKey: ["get-dashboard-data"],
		queryFn: async () => {
			const { data, error } = await supabase.rpc("get_dashboard_stats");
			if (error) throw error;
			return data as DashboardStats;
		},
		staleTime: 6 * 60 * 60 * 1000,
	});

	const {
		data: reports = [],
		isLoading: isReportsLoading,
		refetch: refetchReports,
		isRefetching: isReportRefetching,
	} = useGetMonthlyReports();

	return (
		<ScreenWrapper
			ScrollViewProps={{
				refreshControl: (
					<RefreshControl
						refreshing={isDBStatsRefetching || isReportRefetching}
						onRefresh={() => {
							refetchDBStats();
							refetchReports();
						}}
						tintColor={COLORS.accent.default}
					/>
				),
			}}
		>
			<ScreenTitle title="Dashboard" />
			{isLoading || isReportsLoading ? (
				<ScreenLoader />
			) : (
				<View>
					<View
						style={{
							gap: 16,
						}}
					>
						<YearlyReport reports={reports} />

						<StatsCard title="total revenue">
							<Text className="text-text-white text-4xl font-reg">
								{numberFormatter(
									data?.total_gross_revenue || 0,
								)}{" "}
								MMK
							</Text>
						</StatsCard>
						<StatsCard
							title="active users"
							description={`${data?.expired_count || 0} expired`}
						>
							<Text className="text-text-white text-4xl font-reg">
								{data?.active_count}
							</Text>
						</StatsCard>
						<StatsCard
							title="payments"
							description="total payment breakdown"
						>
							<View className="flex flex-row flex-wrap gap-2">
								{data?.payment_split?.map((it) => (
									<CustomText
										key={it.payment_method}
										style={{
											color: getPaymentTagColor(
												it.payment_method,
											),
											backgroundColor: getPaymentBgColor(
												it.payment_method,
											),
											paddingBlock: 4,
											paddingHorizontal: 12,
											borderRadius: 6,
										}}
									>
										{numberFormatter(it.count || 0)}{" "}
										{getPaymentLabel(it.payment_method)}
									</CustomText>
								))}
							</View>
						</StatsCard>
						<StatsCard title="Average Duration">
							<Text className="text-text-white text-4xl font-reg">
								{numberFormatter(
									Number(
										data?.avg_duration_months.toFixed(1),
									) || 0,
								)}{" "}
								Months
							</Text>
						</StatsCard>
					</View>

					<View
						style={{
							marginTop: 24,
						}}
					>
						<SignOutButton />
					</View>
				</View>
			)}
		</ScreenWrapper>
	);
}

const StatsCard = ({
	title,
	children,
	description,
}: {
	title: string;
	children: React.ReactNode;
	description?: string | null;
}) => {
	return (
		<View className="border border-text-muted p-5 rounded-xl bg-bg-card gap-2">
			<CustomText className="font-reg uppercase">{title}</CustomText>
			{children}
			{description && (
				<CustomText
					style={{
						fontSize: 14,
						color: COLORS.text.secondary,
					}}
				>
					{description}
				</CustomText>
			)}
		</View>
	);
};
