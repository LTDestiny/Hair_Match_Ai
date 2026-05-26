CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "vector";

CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  gender TEXT CHECK (gender IN ('male', 'female', 'non_binary', 'prefer_not_to_say')),
  is_premium BOOLEAN DEFAULT FALSE,
  analyses_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.user_preferences (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  preferred_style_gender TEXT DEFAULT 'both' CHECK (preferred_style_gender IN ('male', 'female', 'both')),
  preferred_lengths TEXT[] DEFAULT '{}',
  avoided_tags TEXT[] DEFAULT '{}',
  budget_level TEXT DEFAULT 'medium' CHECK (budget_level IN ('low', 'medium', 'high')),
  notification_enabled BOOLEAN DEFAULT TRUE,
  fcm_token TEXT,
  language TEXT DEFAULT 'vi',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.hairstyles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_en TEXT,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  description_en TEXT,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'unisex')),
  length TEXT NOT NULL CHECK (length IN ('short', 'medium', 'long', 'extra_long')),
  suitable_face_shapes TEXT[] NOT NULL DEFAULT '{}',
  unsuitable_face_shapes TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  maintenance_level TEXT CHECK (maintenance_level IN ('low', 'medium', 'high')),
  styling_time_minutes INTEGER DEFAULT 10,
  wash_frequency TEXT DEFAULT 'every_2_days',
  thumbnail_url TEXT NOT NULL,
  image_urls TEXT[] DEFAULT '{}',
  video_url TEXT,
  celebrity_references TEXT[] DEFAULT '{}',
  embedding vector(1536),
  search_vector TSVECTOR,
  view_count INTEGER DEFAULT 0,
  bookmark_count INTEGER DEFAULT 0,
  is_trending BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  season TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.face_analyses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  image_storage_path TEXT NOT NULL,
  image_url TEXT,
  face_shape TEXT NOT NULL CHECK (face_shape IN ('oval', 'round', 'square', 'heart', 'oblong', 'diamond', 'triangle', 'unknown')),
  confidence_score FLOAT CHECK (confidence_score BETWEEN 0 AND 1),
  face_features JSONB DEFAULT '{}',
  analysis_notes TEXT,
  ai_model_used TEXT DEFAULT 'claude-sonnet-4-20250514',
  processing_time_ms INTEGER,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.hairstyle_recommendations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  analysis_id UUID NOT NULL REFERENCES public.face_analyses(id) ON DELETE CASCADE,
  hairstyle_id UUID NOT NULL REFERENCES public.hairstyles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  rank SMALLINT NOT NULL CHECK (rank BETWEEN 1 AND 20),
  reason_why_suitable TEXT NOT NULL,
  specific_benefits TEXT[] DEFAULT '{}',
  styling_tips TEXT,
  what_to_tell_stylist TEXT,
  suitability_score FLOAT CHECK (suitability_score BETWEEN 0 AND 1),
  user_rating SMALLINT CHECK (user_rating BETWEEN 1 AND 5),
  user_feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(analysis_id, hairstyle_id)
);

CREATE TABLE public.bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  hairstyle_id UUID NOT NULL REFERENCES public.hairstyles(id) ON DELETE CASCADE,
  collection_name TEXT DEFAULT 'Yêu thích',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, hairstyle_id)
);

CREATE INDEX hairstyles_embedding_idx ON public.hairstyles USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX hairstyles_search_vector_idx ON public.hairstyles USING GIN (search_vector);
CREATE INDEX face_analyses_user_id_idx ON public.face_analyses(user_id);
CREATE INDEX face_analyses_created_at_idx ON public.face_analyses(created_at DESC);
CREATE INDEX recommendations_analysis_id_idx ON public.hairstyle_recommendations(analysis_id);
CREATE INDEX recommendations_user_id_created_idx ON public.hairstyle_recommendations(user_id, created_at DESC);
CREATE INDEX bookmarks_user_id_idx ON public.bookmarks(user_id);

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.update_hairstyle_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector := to_tsvector('simple',
    COALESCE(NEW.name, '') || ' ' ||
    COALESCE(NEW.name_en, '') || ' ' ||
    COALESCE(NEW.description, '') || ' ' ||
    COALESCE(array_to_string(NEW.tags, ' '), '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER hairstyles_search_update
  BEFORE INSERT OR UPDATE ON public.hairstyles
  FOR EACH ROW EXECUTE FUNCTION public.update_hairstyle_search_vector();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, display_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );

  INSERT INTO public.user_preferences (user_id)
  VALUES (NEW.id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.update_bookmark_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.hairstyles SET bookmark_count = bookmark_count + 1 WHERE id = NEW.hairstyle_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.hairstyles SET bookmark_count = GREATEST(bookmark_count - 1, 0) WHERE id = OLD.hairstyle_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER bookmarks_count_trigger
  AFTER INSERT OR DELETE ON public.bookmarks
  FOR EACH ROW EXECUTE FUNCTION public.update_bookmark_count();

CREATE OR REPLACE FUNCTION public.match_hairstyles(
  query_embedding vector(1536),
  match_count int DEFAULT 20,
  filter_gender text DEFAULT NULL,
  filter_lengths text[] DEFAULT NULL,
  filter_face_shape text DEFAULT NULL,
  avoided_tags text[] DEFAULT '{}'
)
RETURNS TABLE (
  id UUID,
  name TEXT,
  description TEXT,
  gender TEXT,
  length TEXT,
  suitable_face_shapes TEXT[],
  tags TEXT[],
  thumbnail_url TEXT,
  maintenance_level TEXT,
  similarity FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    h.id,
    h.name,
    h.description,
    h.gender,
    h.length,
    h.suitable_face_shapes,
    h.tags,
    h.thumbnail_url,
    h.maintenance_level,
    1 - (h.embedding <=> query_embedding) AS similarity
  FROM public.hairstyles h
  WHERE h.is_published = TRUE
    AND h.embedding IS NOT NULL
    AND (filter_gender IS NULL OR filter_gender = 'both' OR h.gender = filter_gender OR h.gender = 'unisex')
    AND (filter_lengths IS NULL OR cardinality(filter_lengths) = 0 OR h.length = ANY(filter_lengths))
    AND (filter_face_shape IS NULL OR filter_face_shape = ANY(h.suitable_face_shapes))
    AND NOT (h.tags && avoided_tags)
  ORDER BY h.embedding <=> query_embedding
  LIMIT match_count;
END;
$$ LANGUAGE plpgsql;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hairstyles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.face_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hairstyle_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can manage own preferences" ON public.user_preferences FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Anyone can read published hairstyles" ON public.hairstyles FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Users can CRUD own analyses" ON public.face_analyses FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own recommendations" ON public.hairstyle_recommendations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Service role can insert recommendations" ON public.hairstyle_recommendations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can CRUD own bookmarks" ON public.bookmarks FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('user-uploads', 'user-uploads', FALSE, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('hairstyle-catalog', 'hairstyle-catalog', TRUE, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Users can upload own face images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'user-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can read own face images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'user-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Catalog images are public"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'hairstyle-catalog');
