import { ScreenTitle, ScreenWrapper } from "@/components/common/index";
import { PricingPlanForm } from "@/components/PricingPlans/index";
import { useLocalSearchParams } from "expo-router";

export default function PlanForm() {
	const data = useLocalSearchParams();

	const plan =
		data && data?.plan
			? (JSON.parse(data?.plan as string) as MonthlyPrice)
			: undefined;

	return (
		<ScreenWrapper
			ScrollViewProps={{
				bounces: false,
			}}
		>
			<ScreenTitle
				title={
					(plan && Object.hasOwn(plan, "id") ? "Update" : "Add New") +
					" Pricing Plan"
				}
				hasBackButton
				TextProps={{
					style: {
						fontSize: 18,
					},
				}}
			/>

			<PricingPlanForm defaultValues={plan} isEditing={!!plan} />
		</ScreenWrapper>
	);
}
