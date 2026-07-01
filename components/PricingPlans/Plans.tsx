import { COLORS } from "@/constants";
import {
	useGetPlanStats,
	useGetPricingPlans,
} from "@/hooks/query-hooks/usePricingPlan";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { RefreshControl, View } from "react-native";
import {
	Divider,
	IconButton,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "../common";
import { PlanStatsChart } from "./PlanStatsChart";
import { PricingPlanCard } from "./PricingPlanCard";

export function Plans() {
	const {
		data: plans = [],
		isLoading,
		isRefetching: isPlansRefetching,
		refetch: refetchPlans,
	} = useGetPricingPlans();
	const {
		data: planStats = [],
		isLoading: planStatsLoading,
		isRefetching: isPlanStatsRefetching,
		refetch: refetchPlanStats,
	} = useGetPlanStats();

	return (
		<ScreenWrapper
			ScrollViewProps={{
				refreshControl: (
					<RefreshControl
						refreshing={isPlansRefetching || isPlanStatsRefetching}
						onRefresh={() => {
							refetchPlans();
							refetchPlanStats();
						}}
					/>
				),
			}}
		>
			<ScreenTitle
				title="Plans"
				extra={
					<IconButton
						onPress={() => router.push(`/plans/plan-form`)}
						backgroundColor={COLORS.accent.default}
					>
						<AntDesign name="plus" size={18} />
					</IconButton>
				}
			/>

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
