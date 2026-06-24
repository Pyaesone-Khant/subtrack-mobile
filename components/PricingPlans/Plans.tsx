import {
	useGetPlanStats,
	useGetPricingPlans,
} from "@/hooks/query-hooks/usePricingPlan";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { View } from "react-native";
import {
	CustomButton,
	Divider,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "../common";
import { PlanStatsChart } from "./PlanStatsChart";
import { PricingPlanCard } from "./PricingPlanCard";

export function Plans() {
	const { data: plans = [], isLoading } = useGetPricingPlans();
	const { data: planStats = [], isLoading: planStatsLoading } =
		useGetPlanStats();

	return (
		<ScreenWrapper>
			<ScreenTitle title="Plans" />

			{isLoading || planStatsLoading ? (
				<ScreenLoader />
			) : (
				<View
					style={{
						gap: 24,
					}}
				>
					<PlanStatsChart data={planStats} />

					<Divider />
					<View
						style={{
							alignItems: "flex-end",
						}}
					>
						<CustomButton
							onPress={() => router.push(`/plans/plan-form`)}
							leftIcon={
								<AntDesign name="plus-circle" size={15} />
							}
							buttonStyle={{
								paddingBlock: 8,
							}}
						>
							Add New
						</CustomButton>
					</View>

					<View
						style={{
							gap: 8,
						}}
					>
						{plans?.map((it) => (
							<PricingPlanCard key={it.id} pricingPlan={it} />
						))}
					</View>
				</View>
			)}
		</ScreenWrapper>
	);
}
