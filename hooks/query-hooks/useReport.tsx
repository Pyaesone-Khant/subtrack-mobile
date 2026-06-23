import { supabase } from "@/services/supabase";
import { useQuery } from "@tanstack/react-query";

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
