-- Member access & approval (applied to the live project via the Supabase CLI/
-- connector; kept here so the schema change is reproducible).
--
-- Model: anyone can sign in (Google or email), but every new member starts as
-- access_status = 'pending' and only the academy admin can approve/deny them.
-- The owner's email is auto-approved + admin on signup.

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS access_status text NOT NULL DEFAULT 'pending';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_admin boolean NOT NULL DEFAULT false;

-- SECURITY DEFINER helper — reads profiles while bypassing RLS so policies can
-- reference it without recursively triggering the profiles policies themselves.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean LANGUAGE sql SECURITY DEFINER STABLE SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
$$;

DROP POLICY IF EXISTS "Admins read all profiles" ON public.profiles;
CREATE POLICY "Admins read all profiles" ON public.profiles
  FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "Admins update any profile" ON public.profiles;
CREATE POLICY "Admins update any profile" ON public.profiles
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Non-admins can still edit their own row (name etc.) but can never change
-- their own access_status / is_admin — the trigger restores the old values.
CREATE OR REPLACE FUNCTION public.protect_access_columns()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_admin() THEN
    NEW.access_status := OLD.access_status;
    NEW.is_admin := OLD.is_admin;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS protect_access_columns ON public.profiles;
CREATE TRIGGER protect_access_columns
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_access_columns();

-- Signup hook: create the profile row with the right access state. The owner
-- email is approved + admin immediately; everyone else waits for approval.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, joined_at, updated_at, access_status, is_admin)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email,
    NOW(),
    NOW(),
    CASE WHEN lower(NEW.email) = 'odarafunmipeculiar@gmail.com' THEN 'approved' ELSE 'pending' END,
    lower(NEW.email) = 'odarafunmipeculiar@gmail.com'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;
