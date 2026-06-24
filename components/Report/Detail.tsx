import { useRevenueSplitLogic } from "@/hooks/useRevenueSplitLogic";
import dayjs from "dayjs";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { View } from "react-native";
import { Divider, ScreenLoader, ScreenTitle, ScreenWrapper } from "../common";
import {
	RevenueOverview,
	RevenueSplitStatus,
	ShareHolderTable,
	SplitRevenue,
} from "../RevenueSplit";

export function ReportDetail() {
	const data = useLocalSearchParams();
	const report =
		data && (JSON.parse(data?.report as string) as MonthlyReport);

	const { state, actions } = useRevenueSplitLogic(report);
	return (
		<ScreenWrapper
			SafeAreaViewProps={{
				style: {
					paddingBottom: 0,
				},
			}}
		>
			<ScreenTitle
				title={dayjs(report?.created_at).format("MMM YYYY")}
				hasBackButton
				TextProps={{
					style: {
						fontSize: 20,
					},
				}}
			/>

			{state.loading ? (
				<ScreenLoader />
			) : (
				<View
					style={{
						gap: 20,
						paddingTop: 12,
					}}
				>
					<RevenueOverview report={report} />
					<Divider />
					<RevenueSplitStatus report={report} />
					<Divider />
					<ShareHolderTable
						shareholders={state.shareholders}
						netRevenue={state.netRevenue}
					/>

					{!state.isSplit && (
						<SplitRevenue
							handleConfirmSplit={actions.handleConfirmSplit}
							loading={state.isPending}
							disabled={
								// check if the current month has ended or not to be able to split the revenue
								!dayjs().isAfter(
									dayjs(report.month).endOf("month"),
								)
							}
						/>
					)}
				</View>
			)}
		</ScreenWrapper>
	);
}
