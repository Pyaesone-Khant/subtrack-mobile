
import { useMemo } from "react";
import { Alert } from "react-native";
import {
    useGetRevenueSplits,
    useGetShareholders,
    useSplitRevenue,
} from "./query-hooks/useReport";

export function useRevenueSplitLogic(
    report: MonthlyReport | null,
) {
    // const { showToast } = useToast();
    const isSplit = report?.split_status === "split";

    const { data: shareholders = [], isLoading: loadingShareholders } =
        useGetShareholders(!!report);

    const { data: existingSplits = [], isLoading: loadingSplits } =
        useGetRevenueSplits(report?.id, isSplit && !!report);

    const loading = loadingShareholders || loadingSplits;

    const netRevenue = Number(report?.net_revenue ?? 0);

    const previewSplits = useMemo(() => {
        return shareholders.map((s) => ({
            ...s,
            amount: Math.round((netRevenue * Number(s.share_percentage)) / 100),
        }));
    }, [shareholders, netRevenue]);

    const totalPercentage = useMemo(() => {
        return shareholders.reduce((sum, s) => sum + Number(s.share_percentage), 0);
    }, [shareholders]);

    const splitMutation = useSplitRevenue();

    function handleConfirmSplit() {
        if (Math.abs(totalPercentage - 100) > 0.01) {
            Alert.alert("Shareholder percentages must total 100%", "error");
            return;
        }
        if (!report) return;

        splitMutation.mutate(
            { report, previewSplits },
            {
                onSuccess: () => {
                    Alert.alert("Success", "Revenue split completed!");
                },
                onError: (err: Error) => {
                    Alert.alert("Error", err.message || "Failed to split revenue");
                },
            },
        );
    }

    return {
        state: {
            isSplit,
            loading,
            shareholders,
            existingSplits,
            previewSplits,
            netRevenue,
            totalPercentage,
            isPending: splitMutation.isPending,
        },
        actions: {
            handleConfirmSplit,
        },
    };
}