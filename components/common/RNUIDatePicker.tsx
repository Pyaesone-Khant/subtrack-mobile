import { COLORS } from "@/constants";
import { Foundation } from "@expo/vector-icons";
import dayjs, { Dayjs } from "dayjs";
import { useRef, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import DateTimePicker from "react-native-ui-datepicker";
import { CustomButton } from "./CustomButton";
import { CustomModal } from "./CustomModal";
import { CustomText } from "./CustomText";

interface DatePickerProps {
	date: dayjs.Dayjs;
	onChange: (date: Dayjs) => void;
	disabled?: boolean;
	minDate?: Dayjs;
	maxDate?: Dayjs;
}

export function RNUIDatePicker({
	date,
	onChange,
	disabled,
	minDate,
	maxDate,
}: DatePickerProps) {
	const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
	const [tempDate, setTempDate] = useState(date);
	const dateRef = useRef(date); // to track the prev date

	const onClose = () => {
		setShowDatePicker(false);
		setTempDate(dateRef?.current); // fallback to prev saved date. if the user didn't save the selected date.
	};

	const handleApply = () => {
		onChange(dayjs(tempDate));
		setShowDatePicker(false);
		dateRef.current = tempDate;
	};

	const handleOpen = () => {
		setShowDatePicker(true);
	};

	return (
		<View>
			<TouchableOpacity
				activeOpacity={0.8}
				onPress={handleOpen}
				style={{
					backgroundColor: COLORS.bg.input,
					borderWidth: 1,
					borderColor: COLORS.border.default,
					paddingBlock: 12,
					paddingHorizontal: 12,
					borderRadius: 8,
					opacity: disabled ? 0.6 : 1,
				}}
				disabled={disabled}
			>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<CustomText
						style={{
							color: COLORS.text.primary,
						}}
					>
						{dayjs(tempDate).format("DD-MM-YYYY")}
					</CustomText>

					<Foundation
						name="calendar"
						size={20}
						color={COLORS.text.secondary}
					/>
				</View>
			</TouchableOpacity>
			<CustomModal
				visible={showDatePicker}
				onClose={onClose}
				title="Select Date"
			>
				<DateTimePicker
					mode="single"
					calendar="gregory"
					date={tempDate}
					onChange={({ date }) => setTempDate(dayjs(date))}
					weekdaysHeight={36}
					minDate={
						minDate ||
						dayjs(
							process.env.EXPO_PUBLIC_PLATFORM_START_DATE,
						).startOf("day")
					}
					maxDate={maxDate || dayjs().endOf("day")}
					style={{
						marginTop: 20,
					}}
					styles={{
						selected: {
							backgroundColor: COLORS.accent.default,
							borderRadius: 999,
							margin: 2,
						},
						today: {
							backgroundColor: COLORS.accent.default + "30",
							borderRadius: 999,
							margin: 2,
						},
						today_label: {
							color: COLORS.accent.default,
						},
						day_cell: {
							borderWidth: 1,
							borderColor: COLORS.accent.default + "20",
							aspectRatio: 1 / 1,
							borderRadius: 999,
						},
						selected_label: styles.label,
						day_label: styles.label,
						weekday_label: {
							...styles.label,
							color: COLORS.accent.hover,
						},
						month_label: styles.label,
						month_selector_label: {
							...styles.label,
							color: COLORS.accent.hover,
							paddingHorizontal: 8,
						},
						selected_month_label: {
							color: COLORS.accent.default,
						},
						year_label: styles.label,
						year_selector_label: {
							...styles.label,
							color: COLORS.accent.hover,
							paddingHorizontal: 8,
						},
						selected_year_label: {
							color: COLORS.accent.default,
						},
						button_next_image: styles.icon,
						button_prev_image: styles.icon,
						disabled_label: {
							color: COLORS.text.muted,
						},
						weekday: {
							borderColor: COLORS.accent.default + "20",
							aspectRatio: 1 / 1,
						},
						weekdays: {
							marginBottom: 8,
						},
					}}
				/>

				<CustomButton
					onPress={handleApply}
					buttonStyle={{
						marginTop: 20,
						paddingBlock: 8,
						alignSelf: "flex-end",
					}}
				>
					Save
				</CustomButton>
			</CustomModal>
		</View>
	);
}

const styles = StyleSheet.create({
	label: {
		color: COLORS.text.white,
		fontFamily: "BitcountSingle_Cursive-Medium",
		fontSize: 16,
	},
	icon: {
		tintColor: COLORS.text.primary,
		height: 16,
		aspectRatio: 1 / 1,
	},
});
