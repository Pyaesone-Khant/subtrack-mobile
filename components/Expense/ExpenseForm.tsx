import {
	CustomButton,
	CustomText,
	FileUpload,
	RHFInput,
	RNUIDatePicker,
} from "@/components/common";
import { COLORS } from "@/constants";
import { useSaveExpense, useUploadFile } from "@/hooks/query-hooks/useExpense";
import { useShowToast } from "@/hooks/useShowToast";
import dayjs, { Dayjs } from "dayjs";
import { File } from "expo-file-system";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { View } from "react-native";
import Toast from "react-native-toast-message";

const UPDATE_VALIDATE_KEYS: (keyof Expense)[] = [
	"amount",
	"date",
	"description",
];

export function ExpenseForm({
	defaultValues,
	isEditing,
}: {
	defaultValues: Expense | undefined;
	isEditing: boolean;
}) {
	const { control, handleSubmit, setValue, getValues } = useForm<
		Pick<Expense, "amount" | "date" | "description">
	>({
		defaultValues: {
			...defaultValues,
			date: defaultValues?.date || dayjs().format("YYYY-MM-DD"),
		},
	});

	const uploadedInvoice = useMemo(() => {
		if (defaultValues?.invoice_url) {
			const splitted_array = defaultValues?.invoice_url?.split("/");
			return splitted_array[splitted_array?.length - 1];
		}
	}, [defaultValues]);

	const [file, setFile] = useState<File | undefined>(undefined);

	const saveExpenseMutation = useSaveExpense();
	useShowToast({
		isError: saveExpenseMutation.isError,
		isSuccess: saveExpenseMutation.isSuccess,
		errorMsg: saveExpenseMutation.error?.message,
		successMsg: isEditing ? "Expense Updated" : "Expense created!",
	});

	const uploadFileMutation = useUploadFile();
	useShowToast({
		isError: uploadFileMutation.isError,
		isSuccess: uploadFileMutation.isSuccess,
		errorMsg: uploadFileMutation.error?.message,
		successMsg: "File uploaded!",
	});

	const onSubmit: SubmitHandler<
		Pick<Expense, "amount" | "date" | "description">
	> = async (data) => {
		let invoice_url = defaultValues?.invoice_url || undefined;

		const payload = {
			id: defaultValues?.id,
			...data,
			invoice_url,
		};

		const isUnchanged = UPDATE_VALIDATE_KEYS.every(
			(key) => defaultValues?.[key] === (data as Partial<Expense>)[key],
		);

		// validation for update (data with unchanged value doesn't need to make an api req)
		if (isUnchanged && !file) {
			Toast.show({
				type: "warning",
				text2: "Unchanged data!",
			});
			return;
		}

		if (file) {
			uploadFileMutation.mutate(file, {
				onSuccess: (invoice_url) => {
					saveExpenseMutation.mutate(
						{ ...payload, invoice_url },
						{
							onSuccess: () => {
								// wait for toast to finish
								setTimeout(() => {
									router.back();
								}, 500);
							},
						},
					);
				},
			});
		} else {
			saveExpenseMutation.mutate(payload, {
				onSuccess: () => {
					// wait for toast to finish
					setTimeout(() => {
						router.back();
					}, 500);
				},
			});
		}
	};

	return (
		<View
			style={{
				paddingTop: 8,
				gap: 20,
			}}
		>
			<RHFInput
				name="description"
				control={control}
				label="Description"
				rules={{
					required: "Description is required!",
				}}
				inputProps={{
					defaultValue: defaultValues?.description.toString(),
					placeholder: "eg. Server Fee",
				}}
			/>
			<RHFInput
				name="amount"
				control={control}
				label="Amount"
				rules={{
					required: "Amount is required!",
					pattern: {
						value: /^\d+$/,
						message: "Please enter a valid amount!",
					},
					min: 1000,
				}}
				inputProps={{
					defaultValue: defaultValues?.amount.toString(),
					placeholder: "eg. 5000",
					keyboardType: "number-pad",
					inputMode: "numeric",
				}}
			/>

			<View
				style={{
					gap: 8,
				}}
			>
				<CustomText>
					<CustomText
						style={{
							color: "red",
						}}
					>
						*
					</CustomText>{" "}
					Date
				</CustomText>
				<RNUIDatePicker
					date={dayjs(getValues("date"))}
					onChange={(date: Dayjs) =>
						setValue("date", dayjs(date).format("YYYY-MM-DD"))
					}
				/>
			</View>

			<View
				style={{
					gap: 8,
				}}
			>
				<CustomText>Invoice (Optional)</CustomText>
				<FileUpload
					value={file}
					onChange={(file) => setFile(file)}
					uploading={uploadFileMutation.isPending}
				/>
				{uploadedInvoice && !file && (
					<CustomText
						style={{
							color: COLORS.text.secondary,
							fontSize: 14,
						}}
					>
						{uploadedInvoice}
					</CustomText>
				)}
			</View>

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
					loading={saveExpenseMutation.isPending}
					disabled={uploadFileMutation.isPending}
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
					disabled={
						saveExpenseMutation.isPending ||
						uploadFileMutation?.isPending
					}
				>
					Cancel
				</CustomButton>
			</View>
		</View>
	);
}
