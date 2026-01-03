-- Add experience_level enum type
CREATE TYPE public.experience_level AS ENUM ('beginner', 'intermediate', 'expert');

-- Add verification_level enum type  
CREATE TYPE public.verification_level AS ENUM ('none', 'email', 'phone', 'kyc');

-- Add experience_level column to profiles
ALTER TABLE public.profiles 
ADD COLUMN experience_level experience_level DEFAULT NULL;

-- Add verification_level column to profiles (rename verification_status to be more structured)
ALTER TABLE public.profiles 
ADD COLUMN verification_level verification_level DEFAULT 'none';

-- Add company_name for client accounts
ALTER TABLE public.profiles 
ADD COLUMN company_name text DEFAULT NULL;

-- Add company_size for client accounts
ALTER TABLE public.profiles 
ADD COLUMN company_size text DEFAULT NULL;

-- Add industry for client accounts
ALTER TABLE public.profiles 
ADD COLUMN industry text DEFAULT NULL;

-- Add onboarding_completed flag
ALTER TABLE public.profiles 
ADD COLUMN onboarding_completed boolean DEFAULT false;