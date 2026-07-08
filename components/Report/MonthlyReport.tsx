import { CustomText } from "@/components/common";
import { COLORS, PAYMENT_METHODS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import { useMemo } from "react";
import { Dimensions, View } from "react-native";
import { PieChart } from "react-native-chart-kit";

const STATS_CARD_LAST_INDEX = 1; // total length 2

export function MonthlyReport({ report }: { report: MonthlyReport }) {
	const screenWidth = Dimensions.get("window").width;

	const pieChartData = useMemo(() => {
		return PAYMENT_METHODS.map((m) => {
			const revenueKey = `${m.key}_revenue` as keyof MonthlyReport;
			return {
				name: m.label,
				population: Number(report?.[revenueKey] ?? 0),
				color: m.chartColor,
				legendFontColor: COLORS.text.secondary,
				legendFontSize: 12,
				legendFontFamily: "BitcountSingle_Cursive-Medium",
			};
		}).filter((d) => d.population > 0);
	}, [report]);

	const StatsData = {
		"Total Revenue": report?.total_revenue || 0,
		Expenses: report?.total_expenses || 0,
	};

	if (!report || !pieChartData?.length) {
		return (
			<View
				style={{
					minHeight: 200,
					justifyContent: "center",
				}}
			>
				<CustomText
					style={{
						textAlign: "center",
						color: COLORS.text.secondary,
						fontSize: 14,
						paddingHorizontal: 20,
					}}
				>
					Currently, there is no report available for this Month.
				</CustomText>
			</View>
		);
	}

	return (
		<View>
			<View
				style={{
					marginBottom: 20,
				}}
			>
				{Object.entries(StatsData).map(([key, value], idx) => (
					<View
						key={key}
						style={[
							{
								flexDirection: "row",
								alignItems: "center",
								borderWidth: 1,
								borderColor: COLORS.accent.glow,
								overflow: "hidden",
							},
							idx !== 0 ? { borderTopWidth: 0 } : {},
							idx === 0 // first index
								? {
										borderTopLeftRadius: 8,
										borderTopRightRadius: 8,
									}
								: idx === STATS_CARD_LAST_INDEX // last index
									? {
											borderBottomLeftRadius: 8,
											borderBottomRightRadius: 8,
										}
									: {},
						]}
					>
						<CustomText
							style={{
								color: COLORS.text.secondary,
								width: "50%",
								padding: 12,
								backgroundColor: COLORS.bg.modalOverlay,
								borderRightWidth: 1,
								borderRightColor: COLORS.accent.glow,
								borderTopLeftRadius: idx === 0 ? 8 : 0,
								borderBottomLeftRadius:
									idx === STATS_CARD_LAST_INDEX ? 8 : 0,
							}}
						>
							{key}
						</CustomText>
						<CustomText
							style={{
								color: COLORS.accent.default,
								padding: 12,
								textAlign: "right",
								flex: 1,
							}}
						>
							{numberFormatter(value)} Ks
						</CustomText>
					</View>
				))}
			</View>
			<CustomText
				style={{
					marginBottom: 8,
					fontSize: 18,
					fontWeight: "600",
				}}
			>
				Payment Breakdown
			</CustomText>
			<View style={{ alignItems: "center" }}>
				<PieChart
					data={pieChartData}
					width={screenWidth}
					height={screenWidth - 48}
					chartConfig={{
						color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
					}}
					accessor="population"
					backgroundColor="transparent"
					center={[screenWidth / 4, 0]}
					paddingLeft="0"
					absolute
					hasLegend={false}
				/>

				<View
					style={{
						flexDirection: "row",
						flexWrap: "wrap",
						gap: 12,
					}}
				>
					{pieChartData.map((d, index) => (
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
									fontSize: 13,
									color: COLORS.text.primary,
								}}
							>
								{d.name}:{" "}
								<CustomText
									style={{
										fontSize: 13,
										color: COLORS.text.secondary,
									}}
								>
									{numberFormatter(d.population)} Ks
								</CustomText>
							</CustomText>
						</View>
					))}
				</View>
			</View>
		</View>
	);
}
