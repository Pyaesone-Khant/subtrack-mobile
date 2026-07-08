import { CustomText } from "@/components/common";
import { COLORS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import dayjs from "dayjs";
import { useMemo } from "react";
import { Dimensions, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

export function YearlyReport({ reports }: { reports: MonthlyReport[] }) {
	const screenWidth = Dimensions.get("window").width;

	const lineChartData = useMemo(() => {
		if (!reports || reports.length === 0) {
			return {
				labels: [""],
				datasets: [{ data: [0] }],
			};
		}

		const slice = reports.slice(-12);
		return {
			labels: slice.map((r) => dayjs(r.month).format("MMM")),
			datasets: [
				{
					data: slice.map((r) => Number(r.total_revenue ?? 0)),
					color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
					strokeWidth: 2,
				},
			],
		};
	}, [reports]);

	return (
		<View>
			<CustomText style={{ marginBottom: 16, fontSize: 18 }}>
				Total Revenue Trend
			</CustomText>
			<LineChart
				data={lineChartData}
				width={screenWidth - 42}
				height={210}
				formatYLabel={(value) => numberFormatter(Number(value))}
				chartConfig={{
					backgroundGradientFrom: COLORS.bg.primary,
					backgroundGradientTo: COLORS.bg.primary,
					decimalPlaces: 0,
					color: (opacity = 1) => COLORS.accent.glow,
					labelColor: (opacity = 1) => COLORS.text.secondary,
					formatYLabel(yLabel) {
						return "Hello";
					},
					propsForDots: {
						r: "5",
						color: COLORS.accent.glow,
						stroke: COLORS.accent.default,
					},
					propsForLabels: {
						fontFamily: "BitcountSingle_Cursive-Medium",
					},
					style: {
						borderRadius: 8,
					},
					strokeWidth: 1,
				}}
				bezier
			/>
		</View>
	);
}
