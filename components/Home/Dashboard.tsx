import {
	getPaymentBgColor,
	getPaymentLabel,
	getPaymentTagColor,
} from "@/constants/payments";
import { supabase } from "@/services/supabase";
import { numberFormatter } from "@/utils/numberFormatter";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Text, View } from "react-native";
import { CustomText } from "../common";

export function Dashboard() {
	const { data, isLoading } = useQuery({
		queryKey: ["get-dashboard-data"],
		queryFn: async () => {
			const { data, error } = await supabase.rpc("get_dashboard_stats");
			if (error) throw error;
			return data as DashboardStats;
		},
		staleTime: 6 * 60 * 60 * 1000,
	});

	return (
		<View
			style={{
				gap: 20,
			}}
		>
			<CustomText
				style={{
					fontSize: 28,
				}}
			>
				Dashboard
			</CustomText>

			<View
				style={{
					// flex: 1,
					gap: 8,
				}}
			>
				<StatsCard title="total revenue">
					<Text className="text-text-white text-4xl font-reg">
						{numberFormatter(data?.total_gross_revenue || 0)} MMK
					</Text>
				</StatsCard>
				<StatsCard title="active users">
					<Text className="text-text-white text-4xl font-reg">
						{data?.active_count}
					</Text>
				</StatsCard>
				<StatsCard title="payments">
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
				<StatsCard title="total revenue">
					<Text className="text-text-white text-4xl font-reg">
						{numberFormatter(data?.total_gross_revenue || 0)} MMK
					</Text>
				</StatsCard>
			</View>
		</View>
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
				<CustomText className="text-base text-cash-default">
					{description}
				</CustomText>
			)}
		</View>
	);
};
