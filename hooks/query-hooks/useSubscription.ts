import { supabase } from "@/services/supabase";
import { useQuery } from "@tanstack/react-query";
import dayjs, { Dayjs } from "dayjs";

export function useGetSubscriptions(month: Dayjs) {
    return useQuery({
        queryKey: ["subscriptions", month],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("subscriptions")
                .select("*")
                .gte("start_date", dayjs(month).startOf("M").format("YYYY-MM-DD"))
                .lte("start_date", dayjs(month).endOf("M").format("YYYY-MM-DD"))
                .order("start_date", { ascending: false });

            if (error) throw error;
            return data as Subscription[];
        },
        staleTime: 60 * 60 * 1000,
    });
}