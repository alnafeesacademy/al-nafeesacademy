-- صارفین کے درجات (Roles)
CREATE TYPE user_role AS ENUM ('super_admin', 'nazim', 'teacher', 'parent');

-- صارف کی پروفائل (Supabase Auth سے جڑی ہوئی؛ پاس ورڈ Supabase خود ہیش کرتا ہے)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role user_role NOT NULL,
  phone TEXT,
  preferred_lang TEXT NOT NULL DEFAULT 'ur' CHECK (preferred_lang IN ('ur', 'en', 'ar')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- اہم تبدیلیوں کا آڈٹ لاگ
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id),
  action TEXT NOT NULL,
  table_name TEXT NOT NULL,
  record_id TEXT NOT NULL,
  old_data JSONB,
  new_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ڈیٹابیس کی سطح پر سیکیورٹی (RLS) فعال کریں
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- صارف صرف اپنی پروفائل دیکھ سکے؛ سپر ایڈمن سب کی دیکھ سکے
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Super admin can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'super_admin'
    )
  );

-- آڈٹ لاگ صرف سپر ایڈمن پڑھ سکے
CREATE POLICY "Only super admin can read audit logs"
  ON public.audit_logs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'super_admin'
    )
  );
