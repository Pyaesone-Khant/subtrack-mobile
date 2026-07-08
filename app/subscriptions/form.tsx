import { CustomButton, ScreenTitle, ScreenWrapper } from "@/components/common/index";
import { SubscriptionForm } from "@/components/Subscription/index";
import { useSubscriptionLogic } from "@/hooks/useSubscriptionLogic";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function FormPage() {
	const data = useLocalSearchParams();

	const subscription =
		data &&
		data?.subscription &&
		(JSON.parse(data?.subscription as string) as Subscription);

	const { state, actions } = useSubscriptionLogic({
		defaultValues: subscription as Subscription,
	});

	return (
		<ScreenWrapper
			ScrollViewProps={{
				bounces: false,
			}}
			SafeAreaViewProps={{
				style: {
					paddingBottom: 0,
				},
			}}
			bottomStickyItem={
				<View
					style={{
						paddingTop: 12,
					}}
				>
					<CustomButton
						onPress={actions.handleSubmit}
						loading={state.isSaving}
						disabled={state.disabledBtn}
					>
						Confirm
					</CustomButton>
				</View>
			}
		>
			<ScreenTitle
				title={
					(subscription && Object.hasOwn(subscription, "id")
						? "Update"
						: "Add New") + " Subscription"
				}
				hasBackButton
				TextProps={{
					style: {
						fontSize: 18,
					},
				}}
			/>
			<SubscriptionForm
				state={state}
				actions={actions}
				isEditing={!!subscription}
			/>
		</ScreenWrapper>
	);
}
