import { COLORS } from "@/constants";
import { useGetPlanStats } from "@/hooks/query-hooks/usePricingPlan";
import { numberFormatter } from "@/utils/numberFormatter";
import { Dimensions, View } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { CustomText, ScreenLoader } from "../common";

export function PlanStatsChart() {
	const { data, isLoading } = useGetPlanStats();
	const screenWidth = Dimensions.get("window").width;

	if (isLoading)
		return (
			<View
				style={{
					height: screenWidth,
				}}
			>
				<ScreenLoader />
			</View>
		);

	// Define visually distinct colors for the different plans
	const chartColors = [
		COLORS.accent.default,
		COLORS.success.default,
		COLORS.warning.default,
		COLORS.danger.default,
		"#a18cd1",
		"#8fd3f4",
	];

	// Map data to the format required by PieChart
	const chartData =
		data?.map((item, index) => ({
			name: `${item.plan_months} Month${item.plan_months > 1 ? "s" : ""}`,
			population: Number(item.subscription_count),
			color: chartColors[index % chartColors.length],
			legendFontColor: COLORS.text.secondary,
			legendFontSize: 14,
		})) || [];

	return (
		<View>
			<CustomText style={{ fontSize: 18 }} className="font-reg">
				Subscription Distribution
			</CustomText>

			{chartData.length > 0 ? (
				<View
					style={{
						alignItems: "center",
					}}
				>
					<PieChart
						data={chartData}
						width={screenWidth}
						height={screenWidth - 48}
						chartConfig={{
							color: (opacity = 1) => COLORS.text.primary,
						}}
						center={[screenWidth / 4, 0]}
						paddingLeft="0"
						accessor={"population"}
						backgroundColor={"transparent"}
						absolute // shows absolute values instead of percentages
						hasLegend={false}
					/>
					<View
						style={{
							flexDirection: "row",
							flexWrap: "wrap",
							gap: 12,
						}}
					>
						{chartData.map((d, index) => (
							<View
								key={index}
								style={{
									flexDirection: "row",
									alignItems: "center",
									width: "48%",
									gap: 8,
								}}
							>
								<View
									style={{
										width: 12,
										height: 12,
										borderRadius: 6,
										backgroundColor: d.color,
									}}
								/>
								<CustomText
									style={{
										fontSize: 14,
										color: COLORS.text.secondary,
									}}
								>
									{d.name}:{" "}
									<CustomText
										style={{
											fontSize: 14,
											color: COLORS.text.primary,
										}}
									>
										{numberFormatter(d.population)}
									</CustomText>
								</CustomText>
							</View>
						))}
					</View>
				</View>
			) : (
				<CustomText className="text-center text-text-muted mt-4">
					No plan statistics available.
				</CustomText>
			)}
		</View>
	);
}
