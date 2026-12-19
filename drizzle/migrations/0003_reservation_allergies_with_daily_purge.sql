ALTER TABLE public.reservations
  ADD COLUMN IF NOT EXISTS allergies text,
  ADD COLUMN IF NOT EXISTS allergy_consent_at timestamptz;

CREATE OR REPLACE FUNCTION public.purge_past_allergies()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  n integer;
BEGIN
  UPDATE public.reservations
  SET allergies = NULL, allergy_consent_at = NULL
  WHERE reservation_date < (now() AT TIME ZONE 'Europe/Paris')::date
    AND (allergies IS NOT NULL OR allergy_consent_at IS NOT NULL);
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.purge_past_allergies() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purge_past_allergies() TO service_role;

CREATE EXTENSION IF NOT EXISTS pg_cron;