import { COLORS } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import { Picker, PickerProps } from "@react-native-picker/picker";
import { useMemo, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { CustomModal } from "./CustomModal";
import { CustomText } from "./CustomText";

type SelectBoxProps = {
	options: {
		label: string;
		value: string | number;
	}[];
	value: string | number | undefined;
	onChange: (value: string) => void;
	title?: string;
	disabled?: boolean;
} & Omit<PickerProps, "onValueChange" | "selectedValue" | "itemStyle">;

export function SelectBox({
	options,
	value,
	onChange,
	title,
	disabled,
	...props
}: SelectBoxProps) {
	const [opened, setOpened] = useState(false);

	const displayedLabel = useMemo(() => {
		return (
			options?.find((it) => it.value === value)?.label ||
			options[0]?.label
		);
	}, [value, options]);

	return (
		<View
			style={{
				gap: 8,
			}}
		>
			<TouchableOpacity
				activeOpacity={0.8}
				onPress={() => setOpened(true)}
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
							maxWidth: "90%",
						}}
						numberOfLines={1}
					>
						{displayedLabel || "Select Inbound"}
					</CustomText>

					<Ionicons
						name="chevron-down"
						size={20}
						color={COLORS.text.secondary}
					/>
				</View>
			</TouchableOpacity>
			<CustomModal
				title={title}
				visible={opened}
				animationType="slide"
				onClose={() => setOpened(false)}
				overlayStyle={{
					backgroundColor: "transparent",
					padding: 0,
					justifyContent: "flex-end",
					borderRadius: 20,
				}}
			>
				<Picker
					selectedValue={value}
					onValueChange={(itemValue, itemIndex) => {
						console.log(itemValue);
						onChange(itemValue.toString());
					}}
					mode="dialog"
					prompt="Just one"
					itemStyle={{
						fontFamily: "BitcountSingle_Cursive-Medium",
						fontSize: 20,
						color: COLORS.text.primary,
					}}
					dropdownIconColor="red"
					dropdownIconRippleColor="purple"
					style={[
						{
							marginTop: 20,
							paddingBlock: 8,
							borderRadius: 8,
						},
						props.style,
					]}
					selectionColor={COLORS.accent.default}
					{...props}
				>
					{options?.map((it) => (
						<Picker.Item
							key={it.value}
							label={it.label}
							value={it.value}
						/>
					))}
				</Picker>
			</CustomModal>
		</View>
	);
}
