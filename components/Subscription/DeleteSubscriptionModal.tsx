import { COLORS } from "@/constants";
import { useDeleteSubscription } from "@/hooks/query-hooks/useSubscription";
import { useShowToast } from "@/hooks/useShowToast";
import { AntDesign } from "@expo/vector-icons";
import dayjs from "dayjs";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { CustomButton, CustomModal, CustomText } from "../common";

export function DeleteSubscriptionModal(props: Subscription) {
	const [opened, setOpened] = useState(false);

	const { id, username, start_date, key_domain, client_email, inbound_id } =
		props;

	const onClose = () => setOpened(false);

	const { mutate, isPending, isError, isSuccess, error } =
		useDeleteSubscription();

	useShowToast({
		isError,
		isSuccess,
		errorMsg: error?.message,
		successMsg: "Subscription deleted successfully!",
	});

	const handleDelete = () => {
		const payload = {
			id,
			username,
			start_date,
			key_domain,
			client_email,
			inbound_id,
		};

		mutate(payload, {
			onSuccess: () => {
				onClose();
				router.replace({
					pathname: "/(tabs)/subscriptions",
				});
			},
		});
	};

	return (
		<>
			<CustomButton
				leftIcon={<AntDesign name="delete" size={16} />}
				onPress={() => setOpened(true)}
				danger
				buttonStyle={{
					flex: 1,
					paddingHorizontal: 0,
				}}
			>
				Delete
			</CustomButton>
			<CustomModal
				visible={opened}
				onClose={onClose}
				title="Delete Subscription"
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
						Are you sure you want to delete this subscription
						subscribed by{" "}
						<CustomText
							style={{
								color: COLORS.accent.default,
							}}
						>
							{username}
						</CustomText>{" "}
						on{" "}
						<CustomText
							style={{
								color: COLORS.accent.default,
							}}
						>
							{dayjs(start_date).format("DD MMM, YYYY")}
						</CustomText>{" "}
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
							onPress={handleDelete}
							loading={isPending}
							danger
						>
							Confirm
						</CustomButton>
					</View>
				</View>
			</CustomModal>
		</>
	);
}
