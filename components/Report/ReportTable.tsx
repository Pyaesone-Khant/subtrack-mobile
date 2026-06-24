import { CustomText, IconButton } from "@/components/common";
import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import dayjs from "dayjs";
import { router } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

const TableColumnTitle = {
	month: "Month",
	total_revenue: "Revenue",
	net_revenue: "Net Revenue",
	total_expenses: "Expenses",
	total_discounts: "Discounts",
	split_status: "Split Status",
	actions: "Actions",
};

type ReportTableProps = {
	data: MonthlyReport[];
};

export function ReportTable({ data }: ReportTableProps) {
	return (
		<View>
			<CustomText style={styles.title}>Monthly Breakdown</CustomText>
			<ScrollView horizontal showsHorizontalScrollIndicator={false}>
				<View>
					{/* Header Row */}
					<View style={[styles.row, styles.headerRow]}>
						{(
							Object.keys(
								TableColumnTitle,
							) as (keyof typeof TableColumnTitle)[]
						).map((key) => (
							<View
								key={key}
								style={[
									styles.cell,
									key === "actions"
										? { borderRightWidth: 0 }
										: {},
								]}
							>
								<CustomText style={styles.headerText}>
									{TableColumnTitle[key]}
								</CustomText>
							</View>
						))}
					</View>

					{/* Data Rows */}
					{data?.map((it) => (
						<Row key={it.id} item={it} />
					))}
				</View>
			</ScrollView>
		</View>
	);
}

type RowProps = {
	item: MonthlyReport;
};

const Row = ({ item }: RowProps) => {
	return (
		<View style={styles.row}>
			{(
				Object.keys(
					TableColumnTitle,
				) as (keyof typeof TableColumnTitle)[]
			).map((key) => {
				if (key === "actions") {
					return (
						<View
							key={key}
							style={[
								styles.cell,
								{
									borderRightWidth: 0,
									alignItems: "center",
									position: "sticky",
								},
							]}
						>
							<IconButton
								onPress={() =>
									router.push({
										pathname: `/reports/detail`,
										params: {
											report: JSON.stringify(item),
										},
									})
								}
								// disabled={item.split_status === "pending"}
							>
								<AntDesign
									name={
										item.split_status === "split"
											? "eye"
											: "scissor"
									}
									color={
										item.split_status === "split"
											? COLORS.text.secondary
											: COLORS.warning.default
									}
								/>
							</IconButton>
						</View>
					);
				}

				return (
					<View key={key} style={styles.cell}>
						<CustomText
							style={{
								fontSize: 14,
								textTransform: "capitalize",
								color:
									key !== "split_status"
										? COLORS.text.primary
										: item.split_status === "split"
											? COLORS.success.default
											: COLORS.warning.default,
								textAlign: "center",
							}}
						>
							{renderValue(key, (item as any)[key])}
						</CustomText>
					</View>
				);
			})}
		</View>
	);
};

const renderValue = (key: string, value: any) => {
	switch (key) {
		case "month":
			return dayjs(value).format("MMM YYYY");
		case "total_revenue":
		case "total_expenses":
		case "total_discounts":
		case "net_revenue":
			return `${Number(value).toLocaleString()} Ks`;
		case "split_status":
			return value === "split" ? "Done" : "Pending";
		case "total_subscriptions":
			return `${value}`;
		default:
			return String(value);
	}
};

const styles = StyleSheet.create({
	title: {
		fontSize: 18,
		marginBottom: 12,
	},
	row: {
		flexDirection: "row",
		borderBottomWidth: 1,
		borderBottomColor: COLORS.accent.glow,
		paddingVertical: 8,
		gap: 8,
		alignItems: "center",
	},
	headerRow: {
		backgroundColor: COLORS.bg.modalOverlay,
		borderTopWidth: 1,
		borderTopColor: COLORS.accent.glow,
		paddingVertical: 12,
	},
	cell: {
		width: 140,
		paddingHorizontal: 8,
		justifyContent: "center",
		borderRightWidth: 1,
		borderRightColor: COLORS.accent.glow,
	},
	headerText: {
		fontWeight: "600",
		fontSize: 14,
		color: COLORS.accent.default,
		textAlign: "center",
	},
});
