import { COLORS } from "@/constants";
import {
	Control,
	Controller,
	FieldValues,
	Path,
	RegisterOptions,
} from "react-hook-form";
import { TextInput, TextInputProps, View } from "react-native";
import { CustomText } from "./CustomText";

interface RFHInputProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	label: string;
	inputProps?: Omit<TextInputProps, "value" | "onChangeText">;
	rules?: Omit<
		RegisterOptions<T, Path<T>>,
		"valueAsNumber" | "valueAsDate" | "setValueAs" | "disabled"
	>;
}

export function RHFInput<T extends FieldValues>({
	name,
	control,
	label,
	inputProps,
	rules,
}: RFHInputProps<T>) {
	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({
				field: { value, onBlur, onChange },
				fieldState: { error },
			}) => (
				<View className="gap-2">
					<CustomText>{label}:</CustomText>
					<TextInput
						{...inputProps}
						value={value}
						onChangeText={onChange}
						style={{
							color: error
								? COLORS.danger.default
								: COLORS.text.primary,
							fontFamily: "BitcountSingle_Cursive-Medium",
							backgroundColor: COLORS.bg.input,
							borderWidth: 1,
							borderColor: error
								? COLORS.danger.default
								: COLORS.border.default,
							paddingBlock: 12,
							paddingHorizontal: 12,
							borderRadius: 8,
							fontSize: 16,
							...inputProps?.style,
						}}
						placeholderTextColor={
							error
								? COLORS.danger.default + "90"
								: COLORS.text.muted
						}
						placeholder={label}
					/>
				</View>
			)}
		/>
	);
}
