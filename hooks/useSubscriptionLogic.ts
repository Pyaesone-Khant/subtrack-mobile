import { PaymentMethodKey } from '@/constants';
import { numberFormatter } from "@/utils/numberFormatter";
import dayjs from "dayjs";
import { useEffect, useMemo } from "react";
import { Control, useForm, UseFormSetValue } from "react-hook-form";
import { useGetPricingPlans } from "./query-hooks/usePricingPlan";

type SubscriptionFormType = {
    final_amount: number;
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

export type UseSubscriptionLogicReturnType = {
    state: {
        plans: {
            label: string,
            value: number | string
        }[],
        control: Control<SubscriptionFormType>,
        currentEndDate: string,
        finalAmount: number,
        duration_months: number,
        payment_method: PaymentMethodKey,
        startDate: string
    },
    actions: {
        handleSubmit: () => void,
        setValue: UseFormSetValue<SubscriptionFormType>
    }
}

export function useSubscriptionLogic({
    defaultValues,
}: {
    defaultValues: Subscription,
}): UseSubscriptionLogicReturnType {
    const { data: pricingPlans = [] } = useGetPricingPlans();

    const plans = pricingPlans.map((it) => ({
        label:
            it.month_count + " month(s) - " + numberFormatter(it.price) + " Ks",
        value: it.month_count,
    }));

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
                duration_months: defaultValues?.duration_months ?? 1,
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

    useEffect(() => {
        if (startDate && durationMonths) {
            const calculatedEndDate = dayjs(startDate)
                .add(Number(durationMonths || 1), "month")
                .format("YYYY-MM-DD");

            if (currentEndDate !== calculatedEndDate) {
                setValue("end_date", calculatedEndDate);
            }

            const selectedPlan = pricingPlans?.find(
                (it) => it.month_count === durationMonths,
            );

            setValue("fee", selectedPlan?.price ?? 0);
        }
    }, [startDate, durationMonths, currentEndDate, setValue, pricingPlans]);

    const finalAmount = useMemo(() => {
        return fee - discount;
    }, [fee, discount])

    const onSubmit = (data: SubscriptionFormType) => {
        console.log(data);
    };

    return {
        state: {
            plans,
            control,
            currentEndDate,
            finalAmount,
            payment_method,
            duration_months: durationMonths,
            startDate
        },
        actions: {
            handleSubmit: handleSubmit(onSubmit),
            setValue
        }
    }
}