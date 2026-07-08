import { COLORS } from "@/constants";
import { useDeletePricingPlan } from "@/hooks/query-hooks/usePricingPlan";
import { useShowToast } from "@/hooks/useShowToast";
import { numberFormatter } from "@/utils/numberFormatter";
import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { View } from "react-native";
import { CustomButton, CustomModal, CustomText, IconButton } from "../common";

export function DeletePlanModal({ plan }: { plan: MonthlyPrice }) {
	const [opened, setOpened] = useState<boolean>(false);

	const { id, price, month_count } = plan || {};

	const onClose = () => setOpened(false);

	const { mutate, isPending, isSuccess, isError, error } =
		useDeletePricingPlan();

	useShowToast({
		isError,
		isSuccess,
		errorMsg: error?.message,
		successMsg: "Plan deleted!",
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
			<CustomModal visible={opened} onClose={onClose} title="Delete Plan">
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
						>{`${month_count} months - ${numberFormatter(price)} MMK`}</CustomText>{" "}
						plan? You can always re-create the plan if you want.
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
