import { COLORS } from "@/constants";
import { useSavePricingPlan } from "@/hooks/query-hooks/usePricingPlan";
import { useShowToast } from "@/hooks/useShowToast";
import { router } from "expo-router";
import { SubmitHandler, useForm } from "react-hook-form";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { CustomButton, RHFInput } from "../common";

const UPDATE_VALIDATE_KEYS: (keyof MonthlyPrice)[] = ["month_count", "price"];

export function PricingPlanForm({
	defaultValues,
	isEditing,
}: {
	defaultValues: MonthlyPrice | undefined;
	isEditing: boolean;
}) {
	const { control, handleSubmit } = useForm<
		Pick<MonthlyPrice, "month_count" | "price">
	>({
		defaultValues: defaultValues,
	});

	const { mutate, isPending, isSuccess, isError, error } =
		useSavePricingPlan();

	useShowToast({
		isError,
		isSuccess,
		errorMsg: error?.message,
		successMsg: isEditing ? "Plan updated!" : "Plan created!",
	});

	const onSubmit: SubmitHandler<
		Pick<MonthlyPrice, "month_count" | "price">
	> = async (data) => {
		const payload = {
			id: defaultValues?.id,
			...data,
		};

		const isUnchanged = UPDATE_VALIDATE_KEYS.every(
			(key) =>
				defaultValues?.[key] === (data as Partial<MonthlyPrice>)[key],
		);

		if (isUnchanged) {
			Toast.show({
				type: "warning",
				text2: "Data unchanged!",
			});
			return;
		}

		mutate(payload, {
			onSuccess: () => {
				// wait for toast to finish!
				setTimeout(() => {
					router.back();
				}, 500);
			},
		});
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
