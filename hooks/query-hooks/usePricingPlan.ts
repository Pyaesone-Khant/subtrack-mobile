import { queryClient } from "@/constants/query-client";
import { supabase } from "@/services/supabase";
import { useMutation, useQuery } from "@tanstack/react-query";
import { router } from "expo-router";

export const useGetPricingPlans = () => {
    return useQuery({
        queryKey: ["pricing"],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("monthly_prices")
                .select("*")
                .order("month_count", { ascending: true });

            if (error) {
                throw error;
            }
            return (data || []) as MonthlyPrice[];
        },
        staleTime: Infinity,
    })
}

export function useSavePricingPlan() {

    return useMutation({
        mutationFn: async (values: { id?: string; month_count: number; price: number }) => {
            const record = {
                month_count: values.month_count,
                price: values.price,
            };

            if (values.id) {
                const { error } = await supabase.from("monthly_prices").update(record).eq("id", values.id);
                if (error) throw error;
                return { isEdit: true };
            } else {
                const { error } = await supabase.from("monthly_prices").insert(record);
                if (error) throw error;
                return { isEdit: false };
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["pricing"] });
            router.back()
        },
    });
}

export function useDeletePricingPlan() {

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase.from("monthly_prices").delete().eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["pricing"] });
        },
    });
}

export const useGetPlanStats = () => {
    return useQuery({
        queryKey: ["get-plan-stats"],
        queryFn: async () => {
            const { data, error } = await supabase.rpc("get_plan_stats");

            if (error) throw error;

            return data as PlanStats[]
        },
        staleTime: 6 * 60 * 60 * 1000
    })
}