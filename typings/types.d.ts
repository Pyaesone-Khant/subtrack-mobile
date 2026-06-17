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