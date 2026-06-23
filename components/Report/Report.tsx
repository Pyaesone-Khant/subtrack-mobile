import {
	Divider,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "@/components/common";
import { useGetMonthlyReports } from "@/hooks/query-hooks/useReport";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { MonthlyReport } from "./MonthlyReport";
import { MonthPicker } from "./MonthPicker";
import { ReportTable } from "./ReportTable";

export function Report() {
	const { data: reports = [], isLoading } = useGetMonthlyReports();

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
		<ScreenWrapper>
			<ScreenTitle title="Report" />

			<View
				style={{
					gap: 20,
				}}
			>
				<MonthPicker
					value={selectedMonth}
					onChange={(date) => setSelectedMonth(date)}
				/>
				<Divider />
				<MonthlyReport report={selectedMonthReport!} />
				<Divider />
				<ReportTable data={tableData} />
			</View>
		</ScreenWrapper>
	);
}
