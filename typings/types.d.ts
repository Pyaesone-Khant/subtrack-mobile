type Profile = {
    avatar_url: string,
    full_name: string,
    id: string,
    updated_at: string,
    username: string | null
}

interface DashboardStats {
    total_gross_revenue: number;
    total_discounts: number;
    active_count: number;
    expired_count: number;
    avg_duration_months: number;
    payment_split: PaymentSplitStat[];
}

interface MonthlyReport {
    id: string;
    month: string;
    total_subscriptions: number;
    total_revenue: number;
    total_discounts: number;
    total_expenses: number;
    net_revenue: number;
    cash_count: number;
    kbzpay_count: number;
    wavepay_count: number;
    ayapay_count: number;
    cbpay_count: number;
    uabpay_count: number;
    cash_revenue: number;
    kbzpay_revenue: number;
    wavepay_revenue: number;
    ayapay_revenue: number;
    cbpay_revenue: number;
    uabpay_revenue: number;
    split_status: 'pending' | 'split';
    split_date: string | null;
    created_at: string;
    updated_at: string;
}

interface Shareholder {
    id: string;
    name: string;
    share_percentage: number;
    created_at: string;
}

interface RevenueSplit {
    id: string;
    report_id: string;
    shareholder_id: string;
    shareholder_name: string;
    share_percentage: number;
    amount: number;
    created_at: string;
}

interface Expense {
    id: string;
    description: string;
    amount: number;
    date: string;
    invoice_url?: string | null;
    created_at: string;
    updated_at: string;
}

interface PaymentSplitStat {
    payment_method: string;
    count: number;
    amount: number;
}

interface MonthlyPrice {
    id: string;
    month_count: number;
    price: number;
    created_at: string;
}

interface PlanStats {
    plan_months: number;
    subscription_count: number;
}

interface Subscription {
    id: string;
    username: string;
    start_date: string;
    end_date: string;
    duration_months: number;
    payment_method: PaymentMethodKey;
    key_domain?: string | null;
    inbound_id?: number | null;
    ss_key?: string | null;
    client_email?: string | null;
    fee: number;
    discount: number;
    created_at: string;
    updated_at: string;
}

interface Server {
    id: string;
    label: string;
    hostname: string;
    port: number;
}

interface XuiServer {
    hostname: string;
    port: number;
}

interface XuiClientPayload {
    email: string;
    expiryTime: number;
    subId?: string;
}

interface XuiInbound {
    id: number;
    port: number;
    protocol: string;
    remark: string;
    settings: string; // JSON string
    clientStats: [];
}