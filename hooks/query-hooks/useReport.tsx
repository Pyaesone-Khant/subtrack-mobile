import { queryClient } from "@/constants/query-client";
import { supabase } from "@/services/supabase";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetMonthlyReports = () => {
	return useQuery({
		queryKey: ["monthlyReports"],
		queryFn: async () => {
			const { data, error } = await supabase
				.from("monthly_reports")
				.select("*")
				.order("month", { ascending: true });
			if (error) throw error;
			return data as MonthlyReport[];
		},
		staleTime: 6 * 60 * 60 * 1000,
	});
};

export function useGetShareholders(enabled: boolean) {
	return useQuery({
		queryKey: ["shareholders"],
		queryFn: async () => {
			const { data, error } = await supabase
				.from("shareholders")
				.select("*")
				.order("name");
			if (error) throw error;
			return data as Shareholder[];
		},
		enabled,
	});
}

export function useGetRevenueSplits(
	reportId: string | undefined,
	enabled: boolean,
) {
	return useQuery({
		queryKey: ["revenue_splits", reportId],
		queryFn: async () => {
			if (!reportId) return [];
			const { data, error } = await supabase
				.from("revenue_splits")
				.select("*")
				.eq("report_id", reportId);
			if (error) throw error;
			return data as RevenueSplit[];
		},
		enabled,
	});
}

export function useSplitRevenue() {
	return useMutation({
		mutationFn: async ({
			report,
			previewSplits,
		}: {
			report: MonthlyReport;
			previewSplits: (Shareholder & { amount: number })[];
		}) => {
			if (!report || previewSplits.length === 0)
				throw new Error("No report or shareholders");

			const splitRows = previewSplits.map((s) => ({
				report_id: report.id,
				shareholder_id: s.id,
				shareholder_name: s.name,
				share_percentage: Number(s.share_percentage),
				amount: s.amount,
			}));

			const { error: insertError } = await supabase
				.from("revenue_splits")
				.insert(splitRows);

			if (insertError) throw insertError;

			const { error: updateError } = await supabase
				.from("monthly_reports")
				.update({
					split_status: "split",
					split_date: new Date().toISOString(),
				})
				.eq("id", report.id);

			if (updateError) throw updateError;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["monthlyReports"] });
			queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
		},
	});
}
