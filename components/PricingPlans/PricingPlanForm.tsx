import { COLORS } from "@/constants";
import { useSavePricingPlan } from "@/hooks/query-hooks/usePricingPlan";
import { router } from "expo-router";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { View } from "react-native";
import { CustomButton, RHFInput } from "../common";

export function PricingPlanForm({
	defaultValues,
	isEditing,
}: {
	defaultValues: MonthlyPrice | undefined;
	isEditing: boolean;
}) {
	const { control, handleSubmit, setValues } =
		useForm<Pick<MonthlyPrice, "month_count" | "price">>();

	useEffect(() => {
		if (defaultValues !== undefined) {
			setValues({
				month_count: defaultValues?.month_count,
				price: defaultValues?.price,
			});
		}
	}, [defaultValues]);

	const { mutate, isPending } = useSavePricingPlan();

	const onSubmit: SubmitHandler<
		Pick<MonthlyPrice, "month_count" | "price">
	> = async (data) => {
		const payload = {
			id: defaultValues?.id,
			...data,
		};

		mutate(payload);
	};

	return (
		<View
			style={{
				paddingTop: 20,
				gap: 20,
			}}
		>
			<RHFInput
				name="month_count"
				control={control}
				label="Duration(months)"
				rules={{
					required: "Duration is required!",
					pattern: {
						value: /^\d+$/,
						message: "Please enter a valid month duration!",
					},
					min: 1,
				}}
				inputProps={{
					defaultValue: defaultValues?.month_count.toString(),
					placeholder: "eg. 1, 2, 3, 6",
					keyboardType: "number-pad",
					inputMode: "numeric",
				}}
			/>
			<RHFInput
				name="price"
				control={control}
				label="Price(MMK)"
				rules={{
					required: "Price is required!",
					pattern: {
						value: /^\d+$/,
						message: "Please enter a valid price!",
					},
					min: 1000,
				}}
				inputProps={{
					defaultValue: defaultValues?.price.toString(),
					placeholder: "eg. 5000",
					keyboardType: "number-pad",
					inputMode: "numeric",
				}}
			/>

			<View
				style={{
					gap: 12,
					marginTop: 8,
				}}
			>
				<CustomButton
					buttonStyle={{
						flex: 1,
					}}
					onPress={handleSubmit(onSubmit)}
					loading={isPending}
				>
					{isEditing ? "Update" : "Confirm"}
				</CustomButton>
				<CustomButton
					buttonStyle={{
						backgroundColor: "transparent",
						flex: 1,
					}}
					labelStyle={{
						color: COLORS.accent.default,
					}}
					onPress={router.back}
				>
					Cancel
				</CustomButton>
			</View>
		</View>
	);
}
