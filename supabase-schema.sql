-- ============================================
-- Subscription Admin Dashboard - Supabase Schema
-- ============================================

-- Monthly pricing table (defines price for each month option)
CREATE TABLE IF NOT EXISTS monthly_prices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month_count INTEGER NOT NULL UNIQUE,
  price NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  duration_months INTEGER NOT NULL CHECK (duration_months > 0),
  payment_method TEXT NOT NULL CHECK (payment_method IN ('cash', 'kbzpay', 'wavepay', 'ayapay', 'cbpay', 'uabpay')),
  key_domain TEXT,
  ss_key TEXT,
  client_email TEXT,
  fee NUMERIC(10, 2) NOT NULL,
  discount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Migration: add ss_key if not present (safe to run on existing DBs)
ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS ss_key TEXT;

-- Migration: add inbound_id if not present (safe to run on existing DBs)
ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS inbound_id INTEGER;

-- Migration: add client_email if not present (safe to run on existing DBs)
ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS client_email TEXT;

-- ============================================
-- Servers table (3x-ui panel registry)
-- ============================================
CREATE TABLE IF NOT EXISTS servers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  label TEXT NOT NULL,
  hostname TEXT NOT NULL UNIQUE,
  port INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE servers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins only on servers" ON servers
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

-- Seed your existing server (update hostname/port as needed)
INSERT INTO servers (label, hostname, port) VALUES
  ('Server 1', 'sk2outline.a1goldsmith.store', 32352)
ON CONFLICT (hostname) DO NOTHING;


-- Monthly reports table (auto-updated by trigger)
CREATE TABLE IF NOT EXISTS monthly_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month DATE NOT NULL UNIQUE,
  total_subscriptions INTEGER NOT NULL DEFAULT 0,
  total_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  total_discounts NUMERIC(10, 2) NOT NULL DEFAULT 0,
  net_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  cash_count INTEGER NOT NULL DEFAULT 0,
  kbzpay_count INTEGER NOT NULL DEFAULT 0,
  wavepay_count INTEGER NOT NULL DEFAULT 0,
  ayapay_count INTEGER NOT NULL DEFAULT 0,
  cbpay_count INTEGER NOT NULL DEFAULT 0,
  uabpay_count INTEGER NOT NULL DEFAULT 0,
  cash_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  kbzpay_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  wavepay_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  ayapay_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  cbpay_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  uabpay_revenue NUMERIC(10, 2) NOT NULL DEFAULT 0,
  split_status TEXT NOT NULL DEFAULT 'pending' CHECK (split_status IN ('pending', 'split')),
  split_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Shareholders table (revenue split recipients)
CREATE TABLE IF NOT EXISTS shareholders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  share_percentage NUMERIC(5, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Revenue splits table (per-shareholder split records per month)
CREATE TABLE IF NOT EXISTS revenue_splits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  report_id UUID NOT NULL REFERENCES monthly_reports(id) ON DELETE CASCADE,
  shareholder_id UUID NOT NULL REFERENCES shareholders(id) ON DELETE CASCADE,
  shareholder_name TEXT NOT NULL,
  share_percentage NUMERIC(5, 2) NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(report_id, shareholder_id)
);

-- Notification logs table (tracks sent email alerts)
CREATE TABLE IF NOT EXISTS notification_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subscription_id UUID NOT NULL REFERENCES subscriptions(id) ON DELETE CASCADE,
  notification_type TEXT NOT NULL DEFAULT 'expiry_warning',
  sent_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(subscription_id, notification_type)
);

-- Seed some default monthly prices
INSERT INTO monthly_prices (month_count, price) VALUES
  (1, 5000),
  (2, 7000),
  (3, 10000),
  (6, 18000)
ON CONFLICT (month_count) DO NOTHING;

-- ============================================
-- Function: Recalculate a single month's report
-- ============================================
CREATE OR REPLACE FUNCTION recalculate_monthly_report(target_month DATE)
RETURNS VOID AS $$
DECLARE
  first_of_month DATE := date_trunc('month', target_month)::DATE;
  r RECORD;
BEGIN
  SELECT
    COUNT(*) AS total_subscriptions,
    COALESCE(SUM(fee), 0) AS total_revenue,
    COALESCE(SUM(discount), 0) AS total_discounts,
    COALESCE(SUM(fee - discount), 0) AS net_revenue,
    COALESCE(SUM(CASE WHEN payment_method = 'cash' THEN 1 ELSE 0 END), 0) AS cash_count,
    COALESCE(SUM(CASE WHEN payment_method = 'kbzpay' THEN 1 ELSE 0 END), 0) AS kbzpay_count,
    COALESCE(SUM(CASE WHEN payment_method = 'wavepay' THEN 1 ELSE 0 END), 0) AS wavepay_count,
    COALESCE(SUM(CASE WHEN payment_method = 'ayapay' THEN 1 ELSE 0 END), 0) AS ayapay_count,
    COALESCE(SUM(CASE WHEN payment_method = 'cbpay' THEN 1 ELSE 0 END), 0) AS cbpay_count,
    COALESCE(SUM(CASE WHEN payment_method = 'uabpay' THEN 1 ELSE 0 END), 0) AS uabpay_count,
    COALESCE(SUM(CASE WHEN payment_method = 'cash' THEN fee - discount ELSE 0 END), 0) AS cash_revenue,
    COALESCE(SUM(CASE WHEN payment_method = 'kbzpay' THEN fee - discount ELSE 0 END), 0) AS kbzpay_revenue,
    COALESCE(SUM(CASE WHEN payment_method = 'wavepay' THEN fee - discount ELSE 0 END), 0) AS wavepay_revenue,
    COALESCE(SUM(CASE WHEN payment_method = 'ayapay' THEN fee - discount ELSE 0 END), 0) AS ayapay_revenue,
    COALESCE(SUM(CASE WHEN payment_method = 'cbpay' THEN fee - discount ELSE 0 END), 0) AS cbpay_revenue,
    COALESCE(SUM(CASE WHEN payment_method = 'uabpay' THEN fee - discount ELSE 0 END), 0) AS uabpay_revenue
  INTO r
  FROM subscriptions
  WHERE date_trunc('month', created_at)::DATE = first_of_month;

  IF r.total_subscriptions = 0 THEN
    -- Remove the report row if no subscriptions exist for this month
    DELETE FROM monthly_reports WHERE month = first_of_month;
  ELSE
    INSERT INTO monthly_reports (
      month, total_subscriptions, total_revenue, total_discounts, net_revenue,
      cash_count, kbzpay_count, wavepay_count, ayapay_count, cbpay_count, uabpay_count,
      cash_revenue, kbzpay_revenue, wavepay_revenue, ayapay_revenue, cbpay_revenue, uabpay_revenue,
      updated_at
    )
    VALUES (
      first_of_month, r.total_subscriptions, r.total_revenue, r.total_discounts, r.net_revenue,
      r.cash_count, r.kbzpay_count, r.wavepay_count, r.ayapay_count, r.cbpay_count, r.uabpay_count,
      r.cash_revenue, r.kbzpay_revenue, r.wavepay_revenue, r.ayapay_revenue, r.cbpay_revenue, r.uabpay_revenue,
      now()
    )
    ON CONFLICT (month)
    DO UPDATE SET
      total_subscriptions = EXCLUDED.total_subscriptions,
      total_revenue = EXCLUDED.total_revenue,
      total_discounts = EXCLUDED.total_discounts,
      net_revenue = EXCLUDED.net_revenue,
      cash_count = EXCLUDED.cash_count,
      kbzpay_count = EXCLUDED.kbzpay_count,
      wavepay_count = EXCLUDED.wavepay_count,
      ayapay_count = EXCLUDED.ayapay_count,
      cbpay_count = EXCLUDED.cbpay_count,
      uabpay_count = EXCLUDED.uabpay_count,
      cash_revenue = EXCLUDED.cash_revenue,
      kbzpay_revenue = EXCLUDED.kbzpay_revenue,
      wavepay_revenue = EXCLUDED.wavepay_revenue,
      ayapay_revenue = EXCLUDED.ayapay_revenue,
      cbpay_revenue = EXCLUDED.cbpay_revenue,
      uabpay_revenue = EXCLUDED.uabpay_revenue,
      updated_at = now();
  END IF;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- Trigger function: Called on subscription changes
-- ============================================
CREATE OR REPLACE FUNCTION trigger_update_monthly_report()
RETURNS TRIGGER AS $$
BEGIN
  -- Recalculate for the affected month(s)
  IF TG_OP = 'DELETE' THEN
    PERFORM recalculate_monthly_report(OLD.created_at::DATE);
    RETURN OLD;
  ELSIF TG_OP = 'UPDATE' THEN
    -- Recalculate both old and new months if created_at changed
    PERFORM recalculate_monthly_report(OLD.created_at::DATE);
    IF date_trunc('month', OLD.created_at) != date_trunc('month', NEW.created_at) THEN
      PERFORM recalculate_monthly_report(NEW.created_at::DATE);
    END IF;
    RETURN NEW;
  ELSE
    -- INSERT
    PERFORM recalculate_monthly_report(NEW.created_at::DATE);
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- Trigger on subscriptions table
-- ============================================
DROP TRIGGER IF EXISTS update_monthly_report_trigger ON subscriptions;
CREATE TRIGGER update_monthly_report_trigger
  AFTER INSERT OR UPDATE OR DELETE ON subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION trigger_update_monthly_report();

-- ============================================
-- Backfill: Populate monthly_reports from existing data
-- ============================================
DO $$
DECLARE
  m RECORD;
BEGIN
  FOR m IN
    SELECT DISTINCT date_trunc('month', created_at)::DATE AS month
    FROM subscriptions
  LOOP
    PERFORM recalculate_monthly_report(m.month);
  END LOOP;
END $$;

-- ============================================
-- Allowed Admins (for RLS email restriction)
-- ============================================
CREATE TABLE IF NOT EXISTS allowed_admins (
  email TEXT PRIMARY KEY
);

-- ⚠️ REPLACE with your actual Gmail addresses
INSERT INTO allowed_admins (email) VALUES
  ('your-first-email@gmail.com'),
  ('your-second-email@gmail.com')
ON CONFLICT (email) DO NOTHING;

-- ============================================
-- Row Level Security
-- ============================================
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE shareholders ENABLE ROW LEVEL SECURITY;
ALTER TABLE revenue_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE allowed_admins ENABLE ROW LEVEL SECURITY;

-- Drop old permissive policies (if they exist)
DROP POLICY IF EXISTS "Allow all on subscriptions" ON subscriptions;
DROP POLICY IF EXISTS "Allow all on monthly_prices" ON monthly_prices;
DROP POLICY IF EXISTS "Allow all on monthly_reports" ON monthly_reports;

-- Admin-only policies (checks JWT email against allowed_admins table)
CREATE POLICY "Admins only on subscriptions" ON subscriptions
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

CREATE POLICY "Admins only on monthly_prices" ON monthly_prices
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

CREATE POLICY "Admins only on monthly_reports" ON monthly_reports
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

CREATE POLICY "Admins only on shareholders" ON shareholders
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

CREATE POLICY "Admins only on revenue_splits" ON revenue_splits
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

CREATE POLICY "Admins only on notification_logs" ON notification_logs
  FOR ALL
  USING (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins))
  WITH CHECK (auth.jwt() ->> 'email' IN (SELECT email FROM allowed_admins));

-- allowed_admins is accessible by all authenticated users (needed for RLS subqueries)
CREATE POLICY "Authenticated read allowed_admins" ON allowed_admins
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- ============================================
-- Function: Get plan subscription statistics
-- ============================================
CREATE OR REPLACE FUNCTION get_plan_stats()
RETURNS TABLE (
  plan_months INTEGER,
  subscription_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    duration_months AS plan_months,
    COUNT(*) AS subscription_count
  FROM subscriptions
  GROUP BY duration_months
  ORDER BY duration_months ASC;
END;
$$ LANGUAGE plpgsql;
