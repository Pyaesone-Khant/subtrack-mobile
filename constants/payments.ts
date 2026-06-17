export type PaymentMethodKey = 'cash' | 'kbzpay' | 'wavepay' | 'ayapay' | 'cbpay' | 'uabpay';

export interface PaymentMethodConfig {
    key: PaymentMethodKey;
    label: string;
    tagColor: string;
    bgColor: string;
    chartColor: string;
}

export const PAYMENT_METHODS: PaymentMethodConfig[] = [
    { key: 'cash', label: 'Cash', tagColor: '#15803d', chartColor: '#52c41a', bgColor: '#dcfce7' },
    { key: 'kbzpay', label: 'KBZ Pay', tagColor: '#1d4ed8', chartColor: '#1677ff', bgColor: '#dbeafe' },
    { key: 'wavepay', label: 'Wave Pay', tagColor: '#854d0e', chartColor: '#faad14', bgColor: '#fef08a' },
    { key: 'ayapay', label: 'AYA Pay', tagColor: '#be185d', chartColor: '#eb2f96', bgColor: '#fce7f3' },
    { key: 'cbpay', label: 'CB Pay', tagColor: '#c2410c', chartColor: '#fa8c16', bgColor: '#ffedd5' },
    { key: 'uabpay', label: 'UAB Pay', tagColor: '#7e22ce', chartColor: '#722ed1', bgColor: '#f3e8ff' },
];

export const PAYMENT_METHOD_MAP: Record<PaymentMethodKey, PaymentMethodConfig> =
    Object.fromEntries(PAYMENT_METHODS.map((m) => [m.key, m])) as Record<
        PaymentMethodKey,
        PaymentMethodConfig
    >;

/** Get display label for a payment method key */
export function getPaymentLabel(key: string): string {
    return (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]?.label ?? key;
}

/** Get tag color for a payment method key */
export function getPaymentTagColor(key: string): string {
    return (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]?.tagColor ?? 'default';
}

export function getPaymentBgColor(key: string): string {
    return (PAYMENT_METHOD_MAP as Record<string, PaymentMethodConfig>)[key]?.bgColor ?? 'white'
}
