export type PaymentMethodKey =
    | "cash"
    | "kbzpay"
    | "wavepay"
    | "ayapay"
    | "cbpay"
    | "uabpay";

export interface PaymentMethodConfig {
    key: PaymentMethodKey;
    label: string;
    tagColor: string;
    bgColor: string;
    chartColor: string;
    logoPath?: number; // using number since require() returns a number ID in Metro
}


export const PAYMENT_METHODS: PaymentMethodConfig[] = [
    {
        key: "cash",
        label: "Cash",
        tagColor: "#15803d",
        chartColor: "#15803d",
        bgColor: "#dcfce7",
    },
    {
        key: "kbzpay",
        label: "KBZ Pay",
        tagColor: "#0950A8",
        chartColor: "#0950A8",
        bgColor: "#dbeafe",
        logoPath: require("@/assets/images/payments/kbz_pay.png"),
    },
    {
        key: "wavepay",
        label: "Wave Pay",
        tagColor: "#854d0e",
        chartColor: "#faad14",
        bgColor: "#fef08a",
        logoPath: require("@/assets/images/payments/wave_pay.png"),
    },
    {
        key: "ayapay",
        label: "AYA Pay",
        tagColor: "#C22136",
        chartColor: "#C22136",
        bgColor: "#fce7f3",
        logoPath: require("@/assets/images/payments/aya_pay.jpeg"),
    },
    {
        key: "cbpay",
        label: "CB Pay",
        tagColor: "#c2410c",
        chartColor: "#fa8c16",
        bgColor: "#ffedd5",
        logoPath: require("@/assets/images/payments/cb_pay.png"),
    },
    {
        key: "uabpay",
        label: "UAB Pay",
        tagColor: "#7e22ce",
        chartColor: "#722ed1",
        bgColor: "#f3e8ff",
        logoPath: require("@/assets/images/payments/uab_pay.jpeg"),
    },
];

export const PAYMENT_METHOD_MAP: Record<PaymentMethodKey, PaymentMethodConfig> =
    Object.fromEntries(PAYMENT_METHODS.map((m) => [m.key, m])) as Record<
        PaymentMethodKey,
        PaymentMethodConfig
    >;

/** Get display label for a payment method key */
export function getPaymentLabel(key: string): string {
    return (
        (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]
            ?.label ?? key
    );
}

/** Get tag color for a payment method key */
export function getPaymentTagColor(key: string): string {
    return (
        (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]
            ?.tagColor ?? "default"
    );
}

export function getPaymentBgColor(key: string): string {
    return (
        (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]
            ?.bgColor ?? "white"
    );
}

export function getPaymentLogoPath(key: string): number | undefined {
    return (
        (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]?.logoPath
    )
}