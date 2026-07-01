import {
	CustomButton,
	CustomModal,
	CustomText,
	IconButton,
} from "@/components/common";
import { COLORS } from "@/constants";
import { useDeleteExpense } from "@/hooks/query-hooks/useExpense";
import { useShowToast } from "@/hooks/useShowToast";
import { numberFormatter } from "@/utils/numberFormatter";
import { AntDesign } from "@expo/vector-icons";
import dayjs from "dayjs";
import { useState } from "react";
import { View } from "react-native";

export function DeleteExpenseModal({ expense }: { expense: Expense }) {
	const [opened, setOpened] = useState<boolean>(false);

	const { id, amount, date, description } = expense || {};

	const onClose = () => setOpened(false);

	const { mutate, isPending, isError, isSuccess, error } = useDeleteExpense();

	useShowToast({
		isError,
		isSuccess,
		errorMsg: error?.message,
		successMsg: "Expense deleted!",
	});

	const handleDeletePlan = () => {
		mutate(id, {
			onSuccess: () => {
				onClose();
			},
		});
	};

	return (
		<View>
			<IconButton
				onPress={() => setOpened(true)}
				backgroundColor={"transparent"}
			>
				<AntDesign
					name="delete"
					color={COLORS.danger.default}
					size={18}
				/>
			</IconButton>
			<CustomModal
				visible={opened}
				onClose={onClose}
				title="Delete Expense"
			>
				<View
					style={{
						paddingTop: 20,
						gap: 16,
					}}
				>
					<CustomText
						style={{
							color: COLORS.text.secondary,
						}}
					>
						Are you sure you want to delete this{" "}
						<CustomText
							style={{
								color: COLORS.accent.default,
							}}
						>
							{numberFormatter(amount)} MMK
						</CustomText>{" "}
						expense you used on{" "}
						<CustomText
							style={{
								color: COLORS.accent.default,
							}}
						>
							{dayjs(date).format("DD MMM, YYYY")}
						</CustomText>{" "}
						for{" "}
						<CustomText
							style={{
								color: COLORS.accent.default,
							}}
						>
							{description}
						</CustomText>
						.
					</CustomText>

					<View
						style={{
							flexDirection: "row",
							gap: 12,
							marginTop: 12,
							justifyContent: "flex-end",
						}}
					>
						<CustomButton
							buttonStyle={{
								backgroundColor: "transparent",
								paddingBlock: 8,
								borderColor: "transparent",
							}}
							onPress={() => setOpened(false)}
							disabled={isPending}
						>
							Cancel
						</CustomButton>
						<CustomButton
							buttonStyle={{
								paddingBlock: 8,
							}}
							onPress={handleDeletePlan}
							loading={isPending}
							danger
						>
							Confirm
						</CustomButton>
					</View>
				</View>
			</CustomModal>
		</View>
	);
}
