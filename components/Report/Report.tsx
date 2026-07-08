import {
	Divider,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "@/components/common";
import { COLORS } from "@/constants";
import { useGetMonthlyReports } from "@/hooks/query-hooks/useReport";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { RefreshControl, View } from "react-native";
import { MonthlyReport } from "./MonthlyReport";
import { MonthPicker } from "./MonthPicker";
import { ReportTable } from "./ReportTable";

export function Report() {
	const {
		data: reports = [],
		isLoading,
		refetch,
		isRefetching,
	} = useGetMonthlyReports();

	const [selectedMonth, setSelectedMonth] = useState(dayjs());

	const selectedMonthReport = useMemo(() => {
		if (!reports || reports.length === 0) return undefined;

		return reports.find(
			(it) =>
				dayjs(selectedMonth).month() === dayjs(it.created_at).month(),
		);
	}, [reports, selectedMonth]);

	const tableData = useMemo(() => [...reports].reverse(), [reports]);

	if (isLoading) return <ScreenLoader />;

	return (
		<ScreenWrapper
			ScrollViewProps={{
				refreshControl: (
					<RefreshControl
						refreshing={isRefetching}
						onRefresh={refetch}
					/>
				),
			}}
		>
			<View
				style={{
					backgroundColor: COLORS.bg.primary,
					paddingBottom: 16,
					marginBottom: 16,
					borderBottomWidth: 1,
					borderColor: COLORS.accent.glow,
				}}
			>
				<ScreenTitle
					title="Report"
					ViewProps={{
						style: {
							paddingBottom: 12,
						},
					}}
				/>
				<MonthPicker
					value={selectedMonth}
					onChange={(date) => setSelectedMonth(date)}
				/>
			</View>

			<View
				style={{
					gap: 20,
				}}
			>
				<MonthlyReport report={selectedMonthReport!} />
				<Divider />
				<ReportTable data={tableData} />
			</View>
		</ScreenWrapper>
	);
}
