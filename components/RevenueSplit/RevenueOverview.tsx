import { numberFormatter } from "@/utils/numberFormatter";
import { View } from "react-native";
import { CustomText } from "../common";
import { StatsData } from "./StatsData";

const REPORT_OVERVIEW_KEYS = [
	"total_revenue",
	"net_revenue",
	"total_expenses",
	"total_discounts",
	"total_subscriptions",
] as const;

export function RevenueOverview({ report }: { report: MonthlyReport }) {
	return (
		<View
			style={{
				gap: 8,
			}}
		>
			<CustomText>Revenue Overview</CustomText>
			<View>
				{REPORT_OVERVIEW_KEYS.map((key, idx) => (
					<StatsData
						key={key}
						label={key}
						value={
							key === "total_subscriptions"
								? report?.[key]
								: numberFormatter(report?.[key]) + " Ks"
						}
						idx={idx}
						lastIdx={REPORT_OVERVIEW_KEYS.length - 1}
					/>
				))}
			</View>
		</View>
	);
}
