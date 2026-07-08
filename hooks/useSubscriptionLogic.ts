import dayjs from "dayjs";
import { router } from "expo-router";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import Toast from "react-native-toast-message";
import { useGetPricingPlans } from "./query-hooks/usePricingPlan";
import { useGetServers, useXuiInbounds } from './query-hooks/useServer';
import { useSaveSubscription } from './query-hooks/useSubscription';
import { useShowToast } from "./useShowToast";

type SubscriptionFormType = {
    final_amount: number;
    server_id: string,
} & Pick<
    Subscription,
    | "start_date"
    | "username"
    | "end_date"
    | "fee"
    | "payment_method"
    | "duration_months"
    | "discount"
    | "inbound_id"
    | "key_domain"
>;

const VALIDATE_KEYS: (keyof Subscription)[] = ["username", "start_date", "end_date", "fee", "payment_method", "duration_months", "discount", "inbound_id", "key_domain"]

export function useSubscriptionLogic({
    defaultValues,
}: {
    defaultValues: Subscription,
}) {
    const { data: plans = [], isLoading: isPlansLoading } = useGetPricingPlans();

    const { data: servers = [], isLoading: isServersLoading } = useGetServers();

    const { control, handleSubmit, setValue, watch } =
        useForm<SubscriptionFormType>({
            defaultValues: {
                ...defaultValues,
                start_date: defaultValues?.start_date
                    ? dayjs(defaultValues.start_date).format("YYYY-MM-DD")
                    : dayjs().format("YYYY-MM-DD"),
                end_date: defaultValues?.end_date
                    ? dayjs(defaultValues.end_date).format("YYYY-MM-DD")
                    : dayjs().add(1, "month").format("YYYY-MM-DD"),
                duration_months: defaultValues?.duration_months || 1,
                payment_method: defaultValues?.payment_method || "cash",
                discount: defaultValues?.discount ?? 0,
            },
        });

    const startDate = watch("start_date");
    const durationMonths = watch("duration_months");
    const currentEndDate = watch("end_date");
    const fee = watch("fee");
    const discount = watch("discount");
    const payment_method = watch("payment_method")
    const server_id = watch("server_id");
    const inbound_id = watch("inbound_id");

    const server = useMemo(() => {
        return servers?.find(s => s.id === server_id) || null;
    }, [servers, server_id]);

    const {
        data: inbounds = [],
        isLoading: isInboundsLoading,
    } = useXuiInbounds(server);

    useEffect(() => {
        if (inbounds.length > 0) {
            const hasExisting = inbounds.find(ib => ib.id === defaultValues?.inbound_id);
            setValue("inbound_id", hasExisting ? hasExisting.id : inbounds[0].id);
        }
    }, [inbounds, defaultValues, setValue]);

    useEffect(() => {
        if (!server_id && (defaultValues?.key_domain || servers?.length)) {
            const defaultServer = servers?.find(it => it.hostname === defaultValues?.key_domain) || servers[0]
            if (defaultServer) {
                setValue("server_id", defaultServer.id);
            }
        }
    }, [defaultValues, servers, server_id, setValue]);

    useEffect(() => {
        if (startDate && durationMonths) {
            const calculatedEndDate = dayjs(startDate)
                .add(Number(durationMonths || 1), "month")
                .format("YYYY-MM-DD");

            if (currentEndDate !== calculatedEndDate) {
                setValue("end_date", calculatedEndDate);
            }

            const selectedPlan = plans?.find(
                (it) => it.month_count === durationMonths,
            );

            setValue("fee", selectedPlan?.price ?? 0);
        }
    }, [startDate, durationMonths, currentEndDate, setValue, plans]);

    const finalAmount = useMemo(() => {
        return fee - discount;
    }, [fee, discount])

    const { mutate, isPending, isError, isSuccess, error } = useSaveSubscription();

    useShowToast({
        isError,
        isSuccess,
        errorMsg: error?.message,
        successMsg: defaultValues?.id ? "Subscription updated successfully!" : "Subscription added successfully!"
    })

    const onSubmit = (data: SubscriptionFormType) => {

        const isUnchanged = defaultValues !== undefined ? VALIDATE_KEYS.every((key) => (defaultValues[key] === (data as Partial<Subscription>)[key])) : false;

        if (isUnchanged) {
            Toast.show({
                type: "warning",
                text2: "Unchanged data!"
            })
        } else {
            const payload = {
                id: defaultValues?.id,
                ...data,
                server,
            }

            mutate(payload, {
                onSuccess: (data) => {
                    setTimeout(() => {
                        router.replace({
                            pathname: `/subscriptions/detail`,
                            params: {
                                subscription: JSON.stringify(data)
                            }
                        })
                    }, 500);
                }
            })
        }
    };

    return {
        state: {
            plans,
            control,
            currentEndDate,
            finalAmount,
            payment_method,
            duration_months: durationMonths,
            startDate,
            servers,
            server_id,
            inbounds,
            inbound_id,
            isSaving: isPending,
            disabledBtn: isPlansLoading || isServersLoading || isInboundsLoading
        },
        actions: {
            handleSubmit: handleSubmit(onSubmit),
            setValue
        }
    }
}