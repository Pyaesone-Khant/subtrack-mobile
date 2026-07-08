import { COLORS } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import dayjs from "dayjs";
import { View } from "react-native";
import { CustomText } from "../common";
import { StatsData } from "./StatsData";

const REVENUE_SPLIT_KEYS = ["split_status", "split_date"] as const;

export function RevenueSplitStatus({ report }: { report: MonthlyReport }) {
	return (
		<View
			style={{
				gap: 8,
			}}
		>
			<CustomText>Revenue Split</CustomText>
			<View>
				{REVENUE_SPLIT_KEYS.map((key, idx) => (
					<StatsData
						key={key}
						label={key}
						value={
							key === "split_date" ? (
								dayjs(report?.[key]).isValid() ? (
									dayjs(report?.[key]).format(
										"D MMM, YYYY (hh:mm A)",
									)
								) : (
									"-"
								)
							) : (
								<View
									style={{
										flexDirection: "row",
										flexGrow: 1,
										justifyContent: "flex-end",
										alignItems: "center",
										gap: 8,
										paddingHorizontal: 12,
									}}
								>
									<Ionicons
										name={
											dayjs(report.split_date).isValid()
												? "checkmark-circle"
												: "time"
										}
										size={20}
										color={
											dayjs(report.split_date).isValid()
												? COLORS.success.default
												: COLORS.warning.default
										}
									/>
									<CustomText
										style={{
											color: dayjs(
												report.split_date,
											).isValid()
												? COLORS.success.default
												: COLORS.warning.default,
											fontSize: 16,
										}}
									>
										{report?.[key] === "split"
											? "Done"
											: "Pending"}
									</CustomText>
								</View>
							)
						}
						idx={idx}
						lastIdx={REVENUE_SPLIT_KEYS.length - 1}
					/>
				))}
			</View>
		</View>
	);
}
