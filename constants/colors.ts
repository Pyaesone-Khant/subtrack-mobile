export const COLORS = {
    bg: {
        primary: '#0f111a',
        secondary: '#1a1d2e',
        card: '#1e2235',
        hover: '#252a3e',
        input: '#161928',
        modalOverlay: 'rgba(0, 0, 0, 0.6)',
    },
    border: {
        default: '#2a2f45',
        focus: '#6c63ff',
    },
    text: {
        primary: '#e8eaf6',
        secondary: '#9ea4c1',
        muted: '#636989',
        white: '#ffffff',
    },
    accent: {
        default: '#6c63ff',
        hover: '#7b73ff',
        light: 'rgba(108, 99, 255, 0.12)',
        glow: 'rgba(108, 99, 255, 0.25)',
    },
    success: {
        default: '#34d399',
        bg: 'rgba(52, 211, 153, 0.1)',
    },
    warning: {
        default: '#fbbf24',
        bg: 'rgba(251, 191, 36, 0.1)',
    },
    danger: {
        default: '#f87171',
        bg: 'rgba(248, 113, 113, 0.1)',
    },
    kbzpay: {
        default: '#0066ff',
        bg: 'rgba(0, 102, 255, 0.1)',
    },
    cash: {
        default: '#34d399',
        bg: 'rgba(52, 211, 153, 0.1)',
    },
} as const;


export const PAYMENT_TYPE_COLORS = {
    'KBZPay': COLORS.kbzpay,
    'Cash': COLORS.cash,
    
}