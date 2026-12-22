CREATE TABLE public.assistant_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  title text NOT NULL DEFAULT 'Nouvelle discussion',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX assistant_conversations_user_updated_idx ON public.assistant_conversations (user_id, updated_at DESC);

CREATE TABLE public.assistant_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES public.assistant_conversations(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX assistant_messages_conversation_created_idx ON public.assistant_messages (conversation_id, created_at);

GRANT SELECT, UPDATE, DELETE ON public.assistant_conversations TO authenticated;
GRANT SELECT ON public.assistant_messages TO authenticated;
GRANT ALL ON public.assistant_conversations, public.assistant_messages TO service_role;

ALTER TABLE public.assistant_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assistant_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff read own assistant conversations" ON public.assistant_conversations
  FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) AND (select public.is_staff((select auth.uid()))));
CREATE POLICY "Staff rename own assistant conversations" ON public.assistant_conversations
  FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()) AND (select public.is_staff((select auth.uid()))))
  WITH CHECK (user_id = (select auth.uid()) AND (select public.is_staff((select auth.uid()))));
CREATE POLICY "Staff delete own assistant conversations" ON public.assistant_conversations
  FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()) AND (select public.is_staff((select auth.uid()))));

CREATE POLICY "Staff read own assistant messages" ON public.assistant_messages
  FOR SELECT TO authenticated
  USING (conversation_id IN (
    SELECT id FROM public.assistant_conversations WHERE user_id = (select auth.uid())
  ) AND (select public.is_staff((select auth.uid()))));