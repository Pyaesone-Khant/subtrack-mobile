import { queryClient } from "@/constants/query-client";
import { supabase } from "@/services/supabase";
import { useMutation, useQuery } from "@tanstack/react-query";
import dayjs, { Dayjs } from "dayjs";
import { File } from "expo-file-system";
import { router } from "expo-router";

export function useGetExpenses(month: Dayjs) {

    return useQuery({
        queryKey: ["expenses", month],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("expenses")
                .select("*")
                .gte("date", dayjs(month).startOf("M").format("YYYY-MM-DD"))
                .lte("date", dayjs(month).endOf("M").format("YYYY-MM-DD"))
                .order("date", { ascending: false });
            if (error) {
                throw error;
            }
            return data as Expense[];
        },
        staleTime: Infinity,
    });
}

export function useSaveExpense() {
    return useMutation({
        mutationFn: async (payload: Partial<Expense> & { id?: string }) => {
            if (payload.id) {
                const { error } = await supabase
                    .from("expenses")
                    .update({ ...payload, updated_at: new Date().toISOString() })
                    .eq("id", payload.id);
                if (error) throw error;
            } else {
                const { id: _id, ...insertPayload } = payload;
                const { error } = await supabase.from("expenses").insert([insertPayload]);
                if (error) throw error;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
            queryClient.invalidateQueries({ queryKey: ["monthlyReports"] });
            queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
            router.back()
        },
    });
}

export function useDeleteExpense() {

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from("expenses")
                .delete()
                .eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
            queryClient.invalidateQueries({ queryKey: ["monthlyReports"] });
            queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
        },
    });
}

export function useUploadFile() {
    return useMutation({
        mutationKey: ["upload"],
        mutationFn: async (file: File) => {
            const fileExt = file.name.split(".").pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
            const { error: uploadError } = await supabase.storage
                .from("invoices")
                .upload(fileName, file);

            if (uploadError) {
                throw new Error(`Upload failed: ${uploadError.message}`);
            }

            const { data: urlData } = supabase.storage
                .from("invoices")
                .getPublicUrl(fileName);

            return urlData?.publicUrl as string;
        },
    })
}