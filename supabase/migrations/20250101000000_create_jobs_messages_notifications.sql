-- Create job_status enum
CREATE TYPE public.job_status AS ENUM ('open', 'in_progress', 'completed', 'cancelled');

-- Create budget_type enum
CREATE TYPE public.budget_type AS ENUM ('fixed', 'hourly');

-- Create experience_level enum (if not exists)
DO $$ BEGIN
  CREATE TYPE public.job_experience_level AS ENUM ('beginner', 'intermediate', 'expert');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Create jobs table
CREATE TABLE public.jobs (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  budget_min DECIMAL(12,2) NOT NULL,
  budget_max DECIMAL(12,2) NOT NULL,
  budget_type budget_type NOT NULL DEFAULT 'fixed',
  category TEXT NOT NULL,
  subcategory TEXT,
  skills TEXT[] DEFAULT '{}',
  experience_level job_experience_level DEFAULT 'intermediate',
  deadline_days INTEGER,
  status job_status DEFAULT 'open',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create job_proposals table
CREATE TABLE public.job_proposals (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  freelancer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  cover_letter TEXT,
  proposed_rate DECIMAL(12,2),
  estimated_hours INTEGER,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'withdrawn')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(job_id, freelancer_id)
);

-- Create messages table
CREATE TABLE public.messages (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT different_users CHECK (sender_id != receiver_id)
);

-- Create message_threads view for easier querying
CREATE OR REPLACE VIEW public.message_threads AS
SELECT DISTINCT
  CASE 
    WHEN m1.sender_id < m1.receiver_id THEN m1.sender_id
    ELSE m1.receiver_id
  END as user1_id,
  CASE 
    WHEN m1.sender_id < m1.receiver_id THEN m1.receiver_id
    ELSE m1.sender_id
  END as user2_id,
  m1.job_id,
  MAX(m1.created_at) as last_message_at,
  COUNT(*) FILTER (WHERE m1.read = false AND m1.receiver_id = auth.uid()) as unread_count
FROM public.messages m1
GROUP BY 
  CASE 
    WHEN m1.sender_id < m1.receiver_id THEN m1.sender_id
    ELSE m1.receiver_id
  END,
  CASE 
    WHEN m1.sender_id < m1.receiver_id THEN m1.receiver_id
    ELSE m1.sender_id
  END,
  m1.job_id;

-- Create notifications table
CREATE TYPE public.notification_type AS ENUM (
  'new_job',
  'new_proposal',
  'proposal_accepted',
  'proposal_rejected',
  'new_message',
  'job_completed',
  'payment_received',
  'payment_sent'
);

CREATE TABLE public.notifications (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  related_job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE,
  related_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create transactions table
CREATE TYPE public.transaction_type AS ENUM ('earning', 'withdrawal', 'refund', 'fee', 'payment');
CREATE TYPE public.transaction_status AS ENUM ('pending', 'processing', 'completed', 'failed');

CREATE TABLE public.transactions (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type transaction_type NOT NULL,
  description TEXT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  status transaction_status DEFAULT 'pending',
  job_id UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
  related_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Jobs policies
CREATE POLICY "Anyone can view open jobs"
ON public.jobs FOR SELECT
USING (status = 'open' OR client_id = auth.uid() OR EXISTS (
  SELECT 1 FROM public.job_proposals 
  WHERE job_proposals.job_id = jobs.id AND job_proposals.freelancer_id = auth.uid()
));

CREATE POLICY "Clients can create jobs"
ON public.jobs FOR INSERT
WITH CHECK (client_id = auth.uid() AND EXISTS (
  SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'client'
));

CREATE POLICY "Clients can update their own jobs"
ON public.jobs FOR UPDATE
USING (client_id = auth.uid());

-- Job proposals policies
CREATE POLICY "Users can view proposals for their jobs or their own proposals"
ON public.job_proposals FOR SELECT
USING (
  EXISTS (SELECT 1 FROM public.jobs WHERE jobs.id = job_proposals.job_id AND jobs.client_id = auth.uid())
  OR freelancer_id = auth.uid()
);

CREATE POLICY "Freelancers can create proposals"
ON public.job_proposals FOR INSERT
WITH CHECK (freelancer_id = auth.uid() AND EXISTS (
  SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'freelancer'
));

CREATE POLICY "Clients can update proposals for their jobs"
ON public.job_proposals FOR UPDATE
USING (
  EXISTS (SELECT 1 FROM public.jobs WHERE jobs.id = job_proposals.job_id AND jobs.client_id = auth.uid())
  OR freelancer_id = auth.uid()
);

-- Messages policies
CREATE POLICY "Users can view their own messages"
ON public.messages FOR SELECT
USING (sender_id = auth.uid() OR receiver_id = auth.uid());

CREATE POLICY "Users can send messages"
ON public.messages FOR INSERT
WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Users can update their received messages"
ON public.messages FOR UPDATE
USING (receiver_id = auth.uid());

-- Notifications policies
CREATE POLICY "Users can view their own notifications"
ON public.notifications FOR SELECT
USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications"
ON public.notifications FOR UPDATE
USING (user_id = auth.uid());

-- Transactions policies
CREATE POLICY "Users can view their own transactions"
ON public.transactions FOR SELECT
USING (user_id = auth.uid());

-- Create indexes for better performance
CREATE INDEX idx_jobs_client_id ON public.jobs(client_id);
CREATE INDEX idx_jobs_status ON public.jobs(status);
CREATE INDEX idx_jobs_created_at ON public.jobs(created_at DESC);
CREATE INDEX idx_job_proposals_job_id ON public.job_proposals(job_id);
CREATE INDEX idx_job_proposals_freelancer_id ON public.job_proposals(freelancer_id);
CREATE INDEX idx_messages_sender_id ON public.messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON public.messages(receiver_id);
CREATE INDEX idx_messages_job_id ON public.messages(job_id);
CREATE INDEX idx_messages_created_at ON public.messages(created_at DESC);
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_read ON public.notifications(user_id, read) WHERE read = false;
CREATE INDEX idx_transactions_user_id ON public.transactions(user_id);
CREATE INDEX idx_transactions_created_at ON public.transactions(created_at DESC);

-- Create trigger for updating updated_at on jobs
CREATE TRIGGER update_jobs_updated_at
BEFORE UPDATE ON public.jobs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create trigger for updating updated_at on job_proposals
CREATE TRIGGER update_job_proposals_updated_at
BEFORE UPDATE ON public.job_proposals
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to count proposals for a job
CREATE OR REPLACE FUNCTION public.get_job_proposal_count(job_uuid UUID)
RETURNS INTEGER AS $$
BEGIN
  RETURN (SELECT COUNT(*) FROM public.job_proposals WHERE job_id = job_uuid);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

