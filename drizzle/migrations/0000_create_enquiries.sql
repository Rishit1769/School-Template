CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('admission', 'visit', 'contact')),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  student_name text,
  applying_for text,
  preferred_date date,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;