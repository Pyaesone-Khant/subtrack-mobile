import { COLORS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import { useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { CustomText } from "../common";

const SHARE_TABLE_COLUMN_TITLES = ["shareholder", "share", "amount"] as const;

export function ShareHolderTable({
	shareholders,
	netRevenue,
}: {
	shareholders: Shareholder[];
	netRevenue: number;
}) {
	const shareholderData = useMemo(() => {
		return shareholders.map((it) => ({
			shareholder: it.name,
			share: it.share_percentage + "%",
			amount:
				numberFormatter(netRevenue * (it.share_percentage / 100) || 0) +
				" Ks",
		}));
	}, [shareholders, netRevenue]);

	return (
		<View
			style={{
				gap: 8,
			}}
		>
			<CustomText>Shareholders</CustomText>
			<ScrollView horizontal showsHorizontalScrollIndicator={false}>
				<View>
					<View style={[styles.row, styles.headerRow]}>
						{SHARE_TABLE_COLUMN_TITLES?.map((it, idx, arr) => (
							<CustomText
								key={it}
								style={[
									styles.cell,
									it === "share" ? { flex: 1 } : { flex: 2 },
									idx === arr.length - 1 && {
										borderRightWidth: 0,
									},
									styles.headerText,
								]}
							>
								{it}
							</CustomText>
						))}
					</View>
					{shareholderData.map((shareholder, rowIdx, rowArr) => (
						<View
							style={[styles.row]}
							key={shareholder.shareholder}
						>
							{SHARE_TABLE_COLUMN_TITLES.map(
								(key, colIdx, colArr) => (
									<CustomText
										key={key}
										style={[
											styles.cell,
											key === "share"
												? { flex: 1 }
												: { flex: 2 },
											colIdx === colArr.length - 1 && {
												borderRightWidth: 0,
											},
										]}
									>
										{(shareholder as any)?.[key]}
									</CustomText>
								),
							)}
						</View>
					))}
				</View>
			</ScrollView>
		</View>
	);
}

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
		alignItems: "center",
	},
	headerRow: {
		backgroundColor: COLORS.bg.modalOverlay,
		paddingVertical: 16,
	},
	cell: {
		minWidth: 200,
		paddingHorizontal: 4,
		justifyContent: "center",
		borderRightWidth: 1,
		borderRightColor: COLORS.accent.glow,
		textAlign: "center",
		fontSize: 14,
		color: COLORS.text.primary,
	},
	headerText: {
		color: COLORS.accent.default,
		textTransform: "capitalize",
		fontSize: 16,
	},
});
