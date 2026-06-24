import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { View } from "react-native";
import { CustomButton, CustomModal, CustomText } from "../common";

export function SplitRevenue({
	loading,
	disabled,
	handleConfirmSplit,
}: {
	loading: boolean;
	disabled: boolean;
	handleConfirmSplit: () => void;
}) {
	const [opened, setOpened] = useState<boolean>(false);

	const onClose = () => setOpened(false);

	return (
		<>
			<CustomButton
				onPress={() => setOpened(true)}
				leftIcon={<AntDesign name="scissor" size={16} />}
				disabled={disabled}
			>
				Split Revenue
			</CustomButton>
			<CustomModal
				visible={opened}
				title="Split Revenue"
				onClose={loading ? () => {} : onClose}
			>
				<View
					style={{
						gap: 20,
						paddingTop: 20,
					}}
				>
					<CustomText
						style={{
							color: COLORS.text.secondary,
						}}
					>
						Are you sure you want to split the net revenue based on
						the Shareholders Table Data?
					</CustomText>

					<View
						style={{
							flexDirection: "row",
							justifyContent: "flex-end",
							alignItems: "center",
							gap: 12,
						}}
					>
						<CustomButton
							buttonStyle={{
								backgroundColor: "transparent",
								paddingBlock: 8,
							}}
							labelStyle={{
								color: COLORS.accent.default,
							}}
							onPress={() => setOpened(false)}
							disabled={loading}
						>
							Cancel
						</CustomButton>
						<CustomButton
							buttonStyle={{
								paddingBlock: 8,
							}}
							onPress={handleConfirmSplit}
							loading={loading}
						>
							Confirm
						</CustomButton>
					</View>
				</View>
			</CustomModal>
		</>
	);
}
