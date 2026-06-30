import { COLORS, getPaymentLabel } from "@/constants";
import dayjs from "dayjs";
import { router } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { CustomText } from "../common";

const formatLabel = (key: string) => {
	const words = key
		.split("_")
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1));
	return words.join(" ");
};

const TABLE_COLUMN_TITLES = [
	"no",
	"username",
	"start_date",
	"duration_months",
	"fee",
	// "status",
] as const;

export function SubscriptionTable({ data }: { data: Subscription[] }) {
	return (
		<>
			<ScrollView horizontal showsHorizontalScrollIndicator={false}>
				<View>
					<View style={[styles.row, styles.headerRow]}>
						{TABLE_COLUMN_TITLES?.map((it, idx, arr) => (
							<CustomText
								key={it}
								style={[
									styles.cell,
									styles.headerText,
									it === "no" || it === "fee"
										? {
												width: 120,
											}
										: {},
								]}
							>
								{formatLabel(it)}
							</CustomText>
						))}
					</View>
					{data.map((item, rowIdx, rowArr) => (
						<Row item={item} key={item.id} no={rowIdx + 1} />
					))}
				</View>
			</ScrollView>
		</>
	);
}

const Row = ({ item, no }: { item: Subscription; no: number }) => {
	const isActive = dayjs().isBefore(item.end_date);
	const bg = isActive ? COLORS.success.bg : COLORS.danger.bg;

	return (
		<TouchableOpacity
			style={[
				styles.row,
				{
					backgroundColor: bg,
				},
			]}
			activeOpacity={0.7}
			onPress={() => {
				router.push({
					pathname: `/subscriptions/detail`,
					params: {
						subscription: JSON.stringify(item),
					},
				});
			}}
		>
			{TABLE_COLUMN_TITLES.map((key: string) => {
				if (key === "no") {
					return (
						<View
							key={key}
							style={[
								styles.cell,
								{
									width: 120,
								},
							]}
						>
							<CustomText
								style={{
									textAlign: "center",
								}}
							>
								{no}
							</CustomText>
						</View>
					);
				}

				return (
					<View
						key={key}
						style={[
							styles.cell,
							key === "fee" ? { width: 120 } : {},
						]}
					>
						<CustomText
							style={[
								{
									fontSize: 14,
									textTransform: "capitalize",
									textAlign: "center",
								},
							]}
						>
							{renderValue(key as keyof Subscription, item)}
						</CustomText>
					</View>
				);
			})}
		</TouchableOpacity>
	);
};

const renderValue = (key: keyof Subscription, subscription: Subscription) => {
	const value = subscription[key];

	switch (key) {
		case "username":
			return value;
		case "duration_months":
			return value + " month" + (value === 1 ? "" : "s");
		case "fee":
			return `${Number(value - (subscription["discount"] || 0)).toLocaleString()} Ks`;
		case "payment_method":
			return getPaymentLabel(value);
		case "start_date":
			return dayjs(value).format("D MMM, YYYY");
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
		paddingVertical: 12,
		marginBlock: 2,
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
		width: 200,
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
		textTransform: "capitalize",
	},
});
