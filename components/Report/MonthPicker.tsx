import { CustomText, IconButton } from "@/components/common";
import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import dayjs, { Dayjs } from "dayjs";
import { StyleSheet, View } from "react-native";

type MonthPickerProps = {
	value: Dayjs;
	onChange: (date: Dayjs) => void;
};

const REPORT_START_DATE = "2026-02-01";

export function MonthPicker({ value, onChange }: MonthPickerProps) {
	const handlePrev = () => {
		onChange(dayjs(value).subtract(1, "month"));
	};

	const handleNext = () => {
		onChange(dayjs(value).add(1, "month"));
	};

	// Automatically disable next arrow if the value reaches the CURRENT month
	const disabledHandleNext = dayjs(value).isSame(dayjs(), "month");

	return (
		<View style={styles.container}>
			<IconButton
				onPress={handlePrev}
				disabled={dayjs(value).isSame(REPORT_START_DATE, "month")} // the start of the reports.
			>
				<AntDesign name="left" />
			</IconButton>

			<View style={styles.textContainer}>
				<CustomText style={styles.text}>
					{dayjs(value).format("MMMM YYYY")}
				</CustomText>
			</View>

			<IconButton onPress={handleNext} disabled={disabledHandleNext}>
				<AntDesign name="right" />
			</IconButton>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		paddingVertical: 12,
		backgroundColor: COLORS.bg.modalOverlay,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: COLORS.accent.glow,
	},
	textContainer: {
		flex: 1,
		alignItems: "center",
	},
	text: {
		fontSize: 18,
		fontWeight: "600",
		color: COLORS.accent.default,
	},
});
