-- ========================================================
-- "صدقات جارية" (Sadaqat Jaria) - Supabase Database Schema
-- ========================================================

-- 1. Create table for Sadaqa memorial pages
CREATE TABLE IF NOT EXISTS public.sadaqa_pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    deceased_name TEXT NOT NULL,
    dua_text TEXT,
    image_url TEXT,
    theme TEXT DEFAULT 'emerald', -- 'emerald', 'midnight', 'parchment'
    tasbeeh_count BIGINT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Index for instant lookup by slug
CREATE INDEX IF NOT EXISTS idx_sadaqa_pages_slug ON public.sadaqa_pages (slug);
CREATE INDEX IF NOT EXISTS idx_sadaqa_pages_created_at ON public.sadaqa_pages (created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.sadaqa_pages ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all memorial pages
CREATE POLICY "Public pages are viewable by everyone" 
ON public.sadaqa_pages 
FOR SELECT 
USING (true);

-- Allow public insert access so anyone can create a memorial page instantly
CREATE POLICY "Anyone can create a sadaqa page" 
ON public.sadaqa_pages 
FOR INSERT 
WITH CHECK (true);

-- Allow public update for tasbeeh counter increments
CREATE POLICY "Anyone can increment tasbeeh count" 
ON public.sadaqa_pages 
FOR UPDATE 
USING (true)
WITH CHECK (true);

-- 2. Atomic Tasbeeh Increment RPC Function
CREATE OR REPLACE FUNCTION public.increment_tasbeeh(page_slug TEXT, count_increment INT DEFAULT 1)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    new_count BIGINT;
BEGIN
    UPDATE public.sadaqa_pages
    SET tasbeeh_count = COALESCE(tasbeeh_count, 0) + count_increment
    WHERE slug = page_slug
    RETURNING tasbeeh_count INTO new_count;
    
    RETURN new_count;
END;
$$;

-- 3. Storage Bucket for Deceased Memorial Images
-- Run this block in the Supabase SQL Editor:
INSERT INTO storage.buckets (id, name, public)
VALUES ('memorial-images', 'memorial-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies for 'memorial-images' bucket
CREATE POLICY "Memorial images are publicly accessible"
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'memorial-images');

CREATE POLICY "Anyone can upload memorial images"
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'memorial-images');
