# HairMatch AI — Ứng dụng Gợi ý Kiểu Tóc bằng Trí Tuệ Nhân Tạo

> **Phiên bản tài liệu:** 1.0.0  
> **Cập nhật lần cuối:** 2026-05-26  
> **Tác giả:** Senior Fullstack Engineer  
> **Trạng thái:** In Development

---

## Mục lục

1. [Tổng quan dự án](#1-tổng-quan-dự-án)
2. [Mục tiêu & Phạm vi](#2-mục-tiêu--phạm-vi)
3. [Tech Stack](#3-tech-stack)
4. [Kiến trúc hệ thống](#4-kiến-trúc-hệ-thống)
5. [Cấu trúc thư mục](#5-cấu-trúc-thư-mục)
6. [Database Schema](#6-database-schema)
7. [AI Pipeline](#7-ai-pipeline)
8. [API & Edge Functions](#8-api--edge-functions)
9. [Tính năng chi tiết](#9-tính-năng-chi-tiết)
10. [Authentication & Authorization](#10-authentication--authorization)
11. [Storage Strategy](#11-storage-strategy)
12. [Firebase Integration](#12-firebase-integration)
13. [Frontend Architecture](#13-frontend-architecture)
14. [Security & Performance](#14-security--performance)
15. [Môi trường & Cấu hình](#15-môi-trường--cấu-hình)
16. [Roadmap & Phân chia Sprint](#16-roadmap--phân-chia-sprint)
17. [Chi phí ước tính](#17-chi-phí-ước-tính)
18. [Hướng dẫn cài đặt & chạy dự án](#18-hướng-dẫn-cài-đặt--chạy-dự-án)
19. [Quy ước code & Git workflow](#19-quy-ước-code--git-workflow)
20. [Câu hỏi thường gặp (FAQ)](#20-câu-hỏi-thường-gặp-faq)

---

## 1. Tổng quan dự án

**HairMatch AI** là ứng dụng web và mobile sử dụng trí tuệ nhân tạo để phân tích khuôn mặt người dùng từ ảnh chụp, từ đó gợi ý các kiểu tóc phù hợp nhất với hình dạng mặt, giới tính, tông màu da và xu hướng thời trang hiện tại.

### Vấn đề cần giải quyết

Hầu hết mọi người khi đến tiệm tóc không biết kiểu tóc nào phù hợp với khuôn mặt mình. Họ thường chọn ngẫu nhiên theo cảm tính, xem ảnh trên mạng mà không biết liệu kiểu đó có hợp với mình không, hoặc hoàn toàn phụ thuộc vào thợ cắt tóc. Kết quả là nhiều người không hài lòng sau khi cắt.

### Giải pháp

HairMatch AI giải quyết vấn đề này bằng cách:

- Phân tích khuôn mặt người dùng chính xác thông qua AI vision
- Đưa ra gợi ý kiểu tóc được cá nhân hóa với lý do cụ thể
- Cho phép người dùng thử nghiệm kiểu tóc ảo (virtual try-on) trước khi quyết định
- Cung cấp hướng dẫn styling và bảo dưỡng cho từng kiểu tóc
- Kết nối người dùng với tiệm tóc gần nhất có thể thực hiện kiểu tóc đó

### Đối tượng người dùng

| Nhóm | Mô tả | Nhu cầu chính |
|---|---|---|
| Người dùng phổ thông (Nam & Nữ) | 18–45 tuổi, muốn thay đổi diện mạo | Gợi ý nhanh, trực quan, dễ hiểu |
| Stylist / Thợ cắt tóc | Chuyên nghiệp, cần công cụ tư vấn khách | Phân tích chi tiết, chuyên sâu |
| Chủ tiệm tóc | Muốn thu hút và giữ chân khách hàng | Kênh marketing, booking tích hợp |

---

## 2. Mục tiêu & Phạm vi

### Mục tiêu kinh doanh

- Đạt 10,000 người dùng hoạt động trong 3 tháng đầu sau launch
- Tỷ lệ chuyển đổi từ free sang premium đạt 5% trong 6 tháng
- NPS (Net Promoter Score) tối thiểu đạt 40
- Thời gian xử lý AI mỗi request dưới 8 giây

### Mục tiêu kỹ thuật

- Độ chính xác phân loại hình dạng khuôn mặt đạt tối thiểu 85%
- Uptime hệ thống đạt 99.5%
- Thời gian phản hồi API trung bình dưới 500ms (ngoại trừ AI processing)
- Hỗ trợ đồng thời tối thiểu 500 concurrent users ở giai đoạn MVP

### Phạm vi MVP (Phase 1)

**Bao gồm:**
- Upload và phân tích ảnh khuôn mặt
- Phân loại 6 hình dạng khuôn mặt cơ bản
- Gợi ý tối đa 10 kiểu tóc phù hợp với mô tả chi tiết
- Đăng nhập qua Google và Email/Password
- Lưu lịch sử phân tích
- Bookmark kiểu tóc yêu thích
- Responsive web app (desktop + mobile browser)

**Không bao gồm trong MVP:**
- Virtual try-on (dời sang Phase 2)
- Mobile native app (iOS/Android)
- Tìm tiệm tóc
- Hệ thống đặt lịch
- Tính năng cộng đồng

---

## 3. Tech Stack

### Frontend

| Layer | Công nghệ | Phiên bản | Lý do chọn |
|---|---|---|---|
| Framework | React | 18.x | Ecosystem lớn, component-based, hooks |
| Build tool | Vite | 5.x | Nhanh hơn CRA, HMR tốt, ESM native |
| Language | TypeScript | 5.x | Type safety, tốt cho team, IDE support |
| Styling | Tailwind CSS | 3.x | Utility-first, không cần viết CSS riêng |
| UI Components | shadcn/ui | latest | Accessible, customizable, không lock-in |
| State management | Zustand | 4.x | Nhẹ, đơn giản, không boilerplate |
| Data fetching | TanStack Query | 5.x | Cache, refetch, loading/error states tốt |
| Router | React Router | 6.x | SPA routing chuẩn |
| Form | React Hook Form | 7.x | Performance, ít re-render |
| Validation | Zod | 3.x | TypeScript-first schema validation |
| Animation | Framer Motion | 11.x | Smooth animations, gesture support |
| Icons | Lucide React | latest | Consistent, lightweight icon set |
| File upload | react-dropzone | latest | Drag & drop, validation |
| Image processing | browser-image-compression | latest | Compress trước khi upload |

### Backend — Supabase (Primary)

| Service | Công nghệ | Mục đích |
|---|---|---|
| Database | PostgreSQL 15 | Lưu trữ chính: users, analyses, hairstyles |
| Auth | Supabase Auth | Google OAuth, Email/Password, Magic Link |
| Storage | Supabase Storage | Ảnh upload, ảnh catalog, ảnh try-on |
| Edge Functions | Deno + TypeScript | Gọi AI APIs, business logic phức tạp |
| Realtime | Supabase Realtime | Cập nhật kết quả AI theo thời gian thực |
| Vector search | pgvector extension | Similarity search cho hairstyle catalog |
| Row Level Security | PostgreSQL RLS | Bảo mật data ở tầng database |
| Full-text search | pg_trgm extension | Tìm kiếm kiểu tóc theo tên, mô tả |

### Backend — Firebase (Supplementary)

| Service | Mục đích | Lý do không dùng Supabase |
|---|---|---|
| FCM (Cloud Messaging) | Push notification | Supabase chưa có push notification native |
| Analytics | Event tracking, funnel analysis | Firebase Analytics có SDK mobile tốt hơn |
| Remote Config | A/B testing, feature flags | Dễ thay đổi config mà không cần deploy |
| App Check | Chống abuse, bot detection | Bảo vệ API endpoints |
| Performance Monitoring | Monitor render time, network | Free tier rất generous |

### AI Layer

| Mục đích | API/Model | Lý do chọn |
|---|---|---|
| Face analysis (vision) | Claude claude-sonnet-4-20250514 (Anthropic) | Tốt nhất cho vision + structured output |
| Hairstyle recommendations | Claude claude-sonnet-4-20250514 (Anthropic) | Reasoning tốt, output có thể trust |
| Image generation (try-on) | Stable Diffusion via Replicate API | Cost-effective, customizable |
| Embedding generation | text-embedding-3-small (OpenAI) | Cheap, đủ tốt cho similarity search |

### Infrastructure & DevOps

| Service | Mục đích |
|---|---|
| Vercel | Deploy frontend, Edge Functions (optional) |
| Supabase Cloud | Managed PostgreSQL + all Supabase services |
| Firebase | FCM, Analytics, Remote Config |
| Cloudflare | CDN cho ảnh catalog, DDoS protection |
| GitHub Actions | CI/CD pipeline |
| Sentry | Error monitoring & performance |

---

## 4. Kiến trúc hệ thống

### Sơ đồ tổng quan

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
│                                                                   │
│   ┌──────────────────┐         ┌──────────────────────────────┐  │
│   │  React Web App   │         │  React Native App (Phase 3)  │  │
│   │  (Vercel CDN)    │         │  iOS / Android               │  │
│   └────────┬─────────┘         └──────────────┬───────────────┘  │
└────────────┼─────────────────────────────────┼───────────────────┘
             │ HTTPS                            │ HTTPS
             ▼                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                       SUPABASE LAYER                             │
│                                                                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │
│  │  Auth    │  │ PostgREST│  │ Storage  │  │ Edge Functions │  │
│  │  Service │  │  API     │  │  API     │  │  (Deno)        │  │
│  └──────────┘  └────┬─────┘  └────┬─────┘  └───────┬────────┘  │
│                     │              │                 │            │
│            ┌────────┴──────────────┴─────────────────┴───────┐  │
│            │           PostgreSQL 15 Database                  │  │
│            │    (+ pgvector + pg_trgm + Row Level Security)   │  │
│            └────────────────────────────────────────────────── ┘  │
└─────────────────────────────────────────────────────────────────┘
             │ Supabase Edge Function calls
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                         AI LAYER                                  │
│                                                                   │
│  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  Anthropic    │  │  OpenAI      │  │  Replicate API       │  │
│  │  Claude API   │  │  Embeddings  │  │  (Stable Diffusion)  │  │
│  │  Vision + Text│  │  API         │  │  Virtual Try-on      │  │
│  └───────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
             │ Push notifications & Analytics
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FIREBASE LAYER                               │
│                                                                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │   FCM    │  │Analytics │  │ Remote   │  │  App Check   │   │
│  │  Push    │  │          │  │  Config  │  │              │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Luồng dữ liệu chính (Data Flow)

```
User uploads photo
      │
      ▼
[1] Frontend validates image
    - Format: JPEG/PNG/WEBP
    - Size: max 10MB
    - Compress to max 2MB (browser-image-compression)
      │
      ▼
[2] Upload to Supabase Storage
    - Bucket: user-uploads (private)
    - Path: {user_id}/{timestamp}_{uuid}.jpg
    - Return: signed URL (expires 1 hour)
      │
      ▼
[3] Call Supabase Edge Function: POST /analyze-face
    - Body: { storage_path, user_id, preferences }
      │
      ▼
[4] Edge Function: Call Claude Vision API
    - Input: image URL + structured prompt
    - Output: face_shape, confidence, features (JSON)
      │
      ▼
[5] Edge Function: Generate embedding
    - Call OpenAI text-embedding-3-small
    - Input: face features description
    - Output: 1536-dim vector
      │
      ▼
[6] Edge Function: pgvector similarity search
    - Query hairstyles table với cosine similarity
    - Filter by gender, length preferences
    - Return top 20 candidate hairstyles
      │
      ▼
[7] Edge Function: Call Claude Text API
    - Input: face analysis + top 20 candidates + user preferences
    - Output: ranked top 10 with explanations (JSON)
      │
      ▼
[8] Save to PostgreSQL
    - face_analyses table
    - hairstyle_recommendations table
      │
      ▼
[9] Send FCM push notification
    - "Kết quả phân tích của bạn đã sẵn sàng!"
      │
      ▼
[10] Supabase Realtime broadcasts to client
     - Client updates UI with results
```

---

## 5. Cấu trúc thư mục

```
hairmatch-ai/
├── apps/
│   ├── web/                          # React web application
│   │   ├── public/
│   │   │   ├── favicon.ico
│   │   │   ├── og-image.png
│   │   │   └── manifest.json
│   │   ├── src/
│   │   │   ├── assets/               # Static assets (images, fonts)
│   │   │   │   ├── images/
│   │   │   │   └── fonts/
│   │   │   ├── components/           # Reusable UI components
│   │   │   │   ├── ui/               # shadcn/ui base components
│   │   │   │   ├── common/           # Shared components
│   │   │   │   │   ├── Navbar.tsx
│   │   │   │   │   ├── Footer.tsx
│   │   │   │   │   ├── LoadingSpinner.tsx
│   │   │   │   │   ├── ErrorBoundary.tsx
│   │   │   │   │   └── SEOHead.tsx
│   │   │   │   ├── upload/           # Upload-related components
│   │   │   │   │   ├── ImageUploader.tsx
│   │   │   │   │   ├── ImagePreview.tsx
│   │   │   │   │   └── UploadProgress.tsx
│   │   │   │   ├── analysis/         # Analysis result components
│   │   │   │   │   ├── FaceShapeResult.tsx
│   │   │   │   │   ├── FaceShapeChart.tsx
│   │   │   │   │   └── AnalysisDetail.tsx
│   │   │   │   ├── hairstyle/        # Hairstyle components
│   │   │   │   │   ├── HairstyleCard.tsx
│   │   │   │   │   ├── HairstyleGrid.tsx
│   │   │   │   │   ├── HairstyleDetail.tsx
│   │   │   │   │   ├── HairstyleFilter.tsx
│   │   │   │   │   └── BookmarkButton.tsx
│   │   │   │   └── tryon/            # Virtual try-on components
│   │   │   │       ├── TryonCanvas.tsx
│   │   │   │       ├── TryonControls.tsx
│   │   │   │       └── TryonResult.tsx
│   │   │   ├── pages/                # Route pages
│   │   │   │   ├── LandingPage.tsx
│   │   │   │   ├── AuthPage.tsx
│   │   │   │   ├── UploadPage.tsx
│   │   │   │   ├── ResultsPage.tsx
│   │   │   │   ├── HairstyleDetailPage.tsx
│   │   │   │   ├── BookmarksPage.tsx
│   │   │   │   ├── HistoryPage.tsx
│   │   │   │   ├── ProfilePage.tsx
│   │   │   │   └── NotFoundPage.tsx
│   │   │   ├── hooks/                # Custom React hooks
│   │   │   │   ├── useAuth.ts
│   │   │   │   ├── useFaceAnalysis.ts
│   │   │   │   ├── useHairstyles.ts
│   │   │   │   ├── useBookmarks.ts
│   │   │   │   ├── useImageUpload.ts
│   │   │   │   └── useNotifications.ts
│   │   │   ├── stores/               # Zustand state stores
│   │   │   │   ├── authStore.ts
│   │   │   │   ├── analysisStore.ts
│   │   │   │   └── uiStore.ts
│   │   │   ├── services/             # API & external service clients
│   │   │   │   ├── supabase.ts       # Supabase client init
│   │   │   │   ├── firebase.ts       # Firebase client init
│   │   │   │   ├── analysisService.ts
│   │   │   │   ├── hairstyleService.ts
│   │   │   │   ├── storageService.ts
│   │   │   │   └── notificationService.ts
│   │   │   ├── types/                # TypeScript type definitions
│   │   │   │   ├── database.types.ts  # Auto-generated từ Supabase
│   │   │   │   ├── analysis.types.ts
│   │   │   │   ├── hairstyle.types.ts
│   │   │   │   └── user.types.ts
│   │   │   ├── utils/                # Helper functions
│   │   │   │   ├── imageUtils.ts
│   │   │   │   ├── formatters.ts
│   │   │   │   ├── validators.ts
│   │   │   │   └── constants.ts
│   │   │   ├── lib/                  # Library configurations
│   │   │   │   ├── queryClient.ts    # TanStack Query config
│   │   │   │   └── analytics.ts      # Firebase Analytics helpers
│   │   │   ├── App.tsx
│   │   │   ├── main.tsx
│   │   │   └── router.tsx
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── mobile/                       # React Native (Phase 3)
│       └── (placeholder)
│
├── supabase/
│   ├── functions/                    # Supabase Edge Functions
│   │   ├── analyze-face/
│   │   │   ├── index.ts             # Main edge function
│   │   │   ├── claudeService.ts     # Claude API calls
│   │   │   ├── embeddingService.ts  # OpenAI embedding
│   │   │   └── fcmService.ts        # Firebase FCM
│   │   ├── generate-tryon/
│   │   │   ├── index.ts
│   │   │   └── replicateService.ts
│   │   └── _shared/
│   │       ├── cors.ts
│   │       ├── auth.ts
│   │       └── rateLimit.ts
│   ├── migrations/                   # Database migrations (numbered)
│   │   ├── 20260101000000_initial_schema.sql
│   │   ├── 20260101000001_enable_pgvector.sql
│   │   ├── 20260101000002_create_users.sql
│   │   ├── 20260101000003_create_hairstyles.sql
│   │   ├── 20260101000004_create_face_analyses.sql
│   │   ├── 20260101000005_create_recommendations.sql
│   │   ├── 20260101000006_create_bookmarks.sql
│   │   ├── 20260101000007_create_tryon_results.sql
│   │   ├── 20260101000008_rls_policies.sql
│   │   └── 20260101000009_seed_hairstyles.sql
│   ├── seed/
│   │   └── hairstyles.json          # Initial hairstyle catalog
│   └── config.toml
│
├── scripts/
│   ├── seed-hairstyles.ts           # Script nhập dữ liệu kiểu tóc
│   ├── generate-embeddings.ts       # Tạo embeddings cho catalog
│   └── sync-types.sh                # Sync Supabase types về local
│
├── .github/
│   └── workflows/
│       ├── ci.yml                   # CI: lint, typecheck, test
│       └── deploy.yml               # CD: deploy to Vercel
│
├── docs/
│   ├── HAIRMATCH_AI.md              # File này
│   ├── API.md                       # API documentation
│   ├── CONTRIBUTING.md
│   └── DEPLOYMENT.md
│
├── .env.example
├── .gitignore
├── package.json                     # Root package (pnpm workspaces)
├── pnpm-workspace.yaml
└── README.md
```

---

## 6. Database Schema

### Thiết lập ban đầu

```sql
-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";        -- pgvector
CREATE EXTENSION IF NOT EXISTS "pg_trgm";       -- full-text search
```

### Bảng `users`

```sql
CREATE TABLE public.users (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL UNIQUE,
  display_name    TEXT,
  avatar_url      TEXT,
  gender          TEXT CHECK (gender IN ('male', 'female', 'non_binary', 'prefer_not_to_say')),
  date_of_birth   DATE,
  bio             TEXT,
  is_premium      BOOLEAN DEFAULT FALSE,
  premium_expires_at TIMESTAMPTZ,
  analyses_count  INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger: tự động tạo user record khi auth user được tạo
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
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Bảng `user_preferences`

```sql
CREATE TABLE public.user_preferences (
  user_id                UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  preferred_style_gender TEXT DEFAULT 'both' CHECK (preferred_style_gender IN ('male', 'female', 'both')),
  preferred_lengths      TEXT[] DEFAULT '{}',  -- ['short', 'medium', 'long']
  avoided_tags           TEXT[] DEFAULT '{}',  -- Các tag muốn tránh
  budget_level           TEXT DEFAULT 'medium' CHECK (budget_level IN ('low', 'medium', 'high')),
  notification_enabled   BOOLEAN DEFAULT TRUE,
  fcm_token              TEXT,                 -- Firebase Cloud Messaging token
  language               TEXT DEFAULT 'vi',
  created_at             TIMESTAMPTZ DEFAULT NOW(),
  updated_at             TIMESTAMPTZ DEFAULT NOW()
);
```

### Bảng `hairstyles`

```sql
CREATE TABLE public.hairstyles (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL,
  name_en         TEXT,                        -- Tên tiếng Anh để search
  slug            TEXT UNIQUE NOT NULL,        -- URL-friendly name
  description     TEXT NOT NULL,              -- Mô tả chi tiết tiếng Việt
  description_en  TEXT,
  gender          TEXT NOT NULL CHECK (gender IN ('male', 'female', 'unisex')),
  length          TEXT NOT NULL CHECK (length IN ('short', 'medium', 'long', 'extra_long')),
  
  -- Face shapes phù hợp (array)
  suitable_face_shapes TEXT[] NOT NULL DEFAULT '{}',
  -- VD: ['oval', 'round', 'heart']
  
  -- Face shapes KHÔNG phù hợp
  unsuitable_face_shapes TEXT[] DEFAULT '{}',
  
  -- Tags để filter và search
  tags            TEXT[] DEFAULT '{}',
  -- VD: ['trendy', 'korean', 'natural', 'wavy', 'curly', 'straight']
  
  -- Styling information
  maintenance_level TEXT CHECK (maintenance_level IN ('low', 'medium', 'high')),
  styling_time_minutes INTEGER,               -- Thời gian styling mỗi ngày
  wash_frequency  TEXT,                       -- 'daily', 'every_2_days', 'weekly'
  
  -- Media
  thumbnail_url   TEXT NOT NULL,              -- Ảnh đại diện
  image_urls      TEXT[] DEFAULT '{}',        -- Nhiều ảnh minh họa
  video_url       TEXT,                       -- Tutorial styling video
  
  -- Celebrity/influencer references
  celebrity_references TEXT[] DEFAULT '{}',
  
  -- Search & AI
  embedding       vector(1536),               -- OpenAI embedding cho similarity search
  search_vector   TSVECTOR,                   -- Full-text search vector
  
  -- Metadata
  view_count      INTEGER DEFAULT 0,
  bookmark_count  INTEGER DEFAULT 0,
  is_trending     BOOLEAN DEFAULT FALSE,
  is_published    BOOLEAN DEFAULT TRUE,
  season          TEXT[],                     -- ['spring', 'summer', 'fall', 'winter'] hoặc null (all year)
  
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index cho vector search
CREATE INDEX hairstyles_embedding_idx ON public.hairstyles
  USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Index cho full-text search
CREATE INDEX hairstyles_search_vector_idx ON public.hairstyles
  USING GIN (search_vector);

-- Trigger cập nhật search_vector
CREATE OR REPLACE FUNCTION update_hairstyle_search_vector()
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
  FOR EACH ROW EXECUTE FUNCTION update_hairstyle_search_vector();
```

### Bảng `face_analyses`

```sql
CREATE TABLE public.face_analyses (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  -- Original image
  image_storage_path TEXT NOT NULL,           -- Path trong Supabase Storage
  image_url       TEXT,                       -- Public/signed URL (cached)
  
  -- AI Analysis results
  face_shape      TEXT NOT NULL CHECK (face_shape IN (
    'oval', 'round', 'square', 'heart', 'oblong', 'diamond', 'triangle', 'unknown'
  )),
  confidence_score FLOAT CHECK (confidence_score BETWEEN 0 AND 1),
  
  -- Detailed facial features (JSON từ Claude)
  face_features   JSONB DEFAULT '{}',
  -- Structure:
  -- {
  --   "jawline": "strong_angular" | "rounded" | "narrow" | "wide",
  --   "cheekbones": "high" | "medium" | "low",
  --   "forehead_width": "narrow" | "medium" | "wide",
  --   "chin_type": "pointed" | "rounded" | "square" | "double",
  --   "face_width_to_height_ratio": 0.75,
  --   "skin_tone": "fair" | "light" | "medium" | "olive" | "tan" | "deep",
  --   "estimated_age_range": "20-25",
  --   "current_hairstyle_visible": "short_sides_long_top",
  --   "glasses": false,
  --   "beard_visible": false
  -- }
  
  -- Processing metadata
  ai_model_used   TEXT DEFAULT 'claude-sonnet-4-20250514',
  processing_time_ms INTEGER,
  status          TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  error_message   TEXT,
  
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index
CREATE INDEX face_analyses_user_id_idx ON public.face_analyses(user_id);
CREATE INDEX face_analyses_created_at_idx ON public.face_analyses(created_at DESC);
CREATE INDEX face_analyses_status_idx ON public.face_analyses(status);
```

### Bảng `hairstyle_recommendations`

```sql
CREATE TABLE public.hairstyle_recommendations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  analysis_id     UUID NOT NULL REFERENCES public.face_analyses(id) ON DELETE CASCADE,
  hairstyle_id    UUID NOT NULL REFERENCES public.hairstyles(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  -- Ranking
  rank            SMALLINT NOT NULL CHECK (rank BETWEEN 1 AND 20),
  
  -- AI reasoning (tiếng Việt)
  reason_why_suitable TEXT NOT NULL,         -- Tại sao phù hợp
  specific_benefits   TEXT[],               -- Các lợi ích cụ thể
  styling_tips        TEXT,                 -- Mẹo styling cho người này
  what_to_tell_stylist TEXT,               -- Nói gì khi đến tiệm
  
  -- Scores
  suitability_score FLOAT CHECK (suitability_score BETWEEN 0 AND 1),
  
  -- User interaction
  user_rating     SMALLINT CHECK (user_rating BETWEEN 1 AND 5),
  user_feedback   TEXT,
  
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(analysis_id, hairstyle_id)
);

-- Index
CREATE INDEX recommendations_analysis_id_idx ON public.hairstyle_recommendations(analysis_id);
CREATE INDEX recommendations_user_id_created_idx ON public.hairstyle_recommendations(user_id, created_at DESC);
```

### Bảng `bookmarks`

```sql
CREATE TABLE public.bookmarks (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  hairstyle_id    UUID NOT NULL REFERENCES public.hairstyles(id) ON DELETE CASCADE,
  collection_name TEXT DEFAULT 'Yêu thích',
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id, hairstyle_id)
);

-- Index
CREATE INDEX bookmarks_user_id_idx ON public.bookmarks(user_id);

-- Trigger: cập nhật bookmark_count trong hairstyles
CREATE OR REPLACE FUNCTION update_bookmark_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.hairstyles SET bookmark_count = bookmark_count + 1 WHERE id = NEW.hairstyle_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.hairstyles SET bookmark_count = bookmark_count - 1 WHERE id = OLD.hairstyle_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER bookmarks_count_trigger
  AFTER INSERT OR DELETE ON public.bookmarks
  FOR EACH ROW EXECUTE FUNCTION update_bookmark_count();
```

### Bảng `tryon_results`

```sql
CREATE TABLE public.tryon_results (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  analysis_id     UUID REFERENCES public.face_analyses(id) ON DELETE SET NULL,
  hairstyle_id    UUID NOT NULL REFERENCES public.hairstyles(id) ON DELETE CASCADE,
  
  -- Generated image
  result_storage_path TEXT,
  result_image_url TEXT,
  
  -- Generation metadata
  model_used      TEXT DEFAULT 'stable-diffusion-xl',
  prompt_used     TEXT,                      -- Prompt đã dùng để generate
  generation_time_ms INTEGER,
  status          TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  error_message   TEXT,
  
  -- User interaction
  is_liked        BOOLEAN,
  is_shared       BOOLEAN DEFAULT FALSE,
  
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index
CREATE INDEX tryon_results_user_id_idx ON public.tryon_results(user_id);
```

### Row Level Security (RLS) Policies

```sql
-- Bật RLS cho tất cả tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.face_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hairstyle_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tryon_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hairstyles ENABLE ROW LEVEL SECURITY;

-- Users: chỉ xem và sửa profile của chính mình
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- Face analyses: chỉ CRUD của chính mình
CREATE POLICY "Users can CRUD own analyses"
  ON public.face_analyses FOR ALL
  USING (auth.uid() = user_id);

-- Recommendations: chỉ xem của chính mình
CREATE POLICY "Users can view own recommendations"
  ON public.hairstyle_recommendations FOR SELECT
  USING (auth.uid() = user_id);

-- Bookmarks: chỉ CRUD của chính mình
CREATE POLICY "Users can CRUD own bookmarks"
  ON public.bookmarks FOR ALL
  USING (auth.uid() = user_id);

-- Hairstyles: public read, admin write
CREATE POLICY "Anyone can read published hairstyles"
  ON public.hairstyles FOR SELECT
  USING (is_published = TRUE);
```

---

## 7. AI Pipeline

### 7.1 Face Analysis với Claude Vision

**Edge Function:** `supabase/functions/analyze-face/claudeService.ts`

```typescript
import Anthropic from "npm:@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: Deno.env.get("ANTHROPIC_API_KEY")!,
});

export interface FaceAnalysisResult {
  face_shape: "oval" | "round" | "square" | "heart" | "oblong" | "diamond" | "triangle" | "unknown";
  confidence_score: number;
  face_features: {
    jawline: "strong_angular" | "rounded" | "narrow" | "wide";
    cheekbones: "high" | "medium" | "low";
    forehead_width: "narrow" | "medium" | "wide";
    chin_type: "pointed" | "rounded" | "square" | "double";
    face_width_to_height_ratio: number;
    skin_tone: "fair" | "light" | "medium" | "olive" | "tan" | "deep";
    estimated_age_range: string;
    current_hairstyle_visible: string | null;
    glasses: boolean;
    beard_visible: boolean;
  };
  analysis_notes: string;
}

export async function analyzeFaceWithClaude(imageUrl: string): Promise<FaceAnalysisResult> {
  const systemPrompt = `Bạn là chuyên gia phân tích khuôn mặt với 20 năm kinh nghiệm trong ngành tóc và làm đẹp.
Nhiệm vụ của bạn là phân tích hình dạng khuôn mặt từ ảnh và trả về kết quả dưới dạng JSON thuần túy (không có markdown, không có giải thích thêm).

Các hình dạng mặt có thể xác định:
- oval: Mặt trứng - chiều dài > chiều rộng, xương gò má rộng nhất, trán và hàm cân đối
- round: Mặt tròn - chiều dài và chiều rộng gần bằng nhau, hàm và trán tròn
- square: Mặt vuông - trán, gò má, và hàm có độ rộng gần bằng nhau, góc hàm rõ
- heart: Mặt trái tim - trán rộng, gò má cao, cằm nhọn
- oblong: Mặt dài - chiều dài rõ rệt hơn chiều rộng, trán và hàm cân đối
- diamond: Mặt kim cương - gò má rộng nhất, trán và hàm hẹp
- triangle: Mặt tam giác - hàm rộng hơn trán
- unknown: Không thể xác định rõ ràng

Luôn trả về JSON hợp lệ theo đúng schema được yêu cầu.`;

  const userPrompt = `Phân tích khuôn mặt trong ảnh này và trả về JSON với schema sau:
{
  "face_shape": "oval|round|square|heart|oblong|diamond|triangle|unknown",
  "confidence_score": 0.0-1.0,
  "face_features": {
    "jawline": "strong_angular|rounded|narrow|wide",
    "cheekbones": "high|medium|low",
    "forehead_width": "narrow|medium|wide",
    "chin_type": "pointed|rounded|square|double",
    "face_width_to_height_ratio": number,
    "skin_tone": "fair|light|medium|olive|tan|deep",
    "estimated_age_range": "string (VD: '25-30')",
    "current_hairstyle_visible": "string hoặc null",
    "glasses": boolean,
    "beard_visible": boolean
  },
  "analysis_notes": "Nhận xét ngắn bằng tiếng Việt về đặc điểm nổi bật của khuôn mặt"
}

Chỉ trả về JSON, không có text khác.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "url", url: imageUrl },
          },
          { type: "text", text: userPrompt },
        ],
      },
    ],
  });

  const textContent = response.content.find((c) => c.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("No text response from Claude");
  }

  return JSON.parse(textContent.text) as FaceAnalysisResult;
}
```

### 7.2 Recommendation System với Claude Text

```typescript
export interface HairstyleRecommendation {
  hairstyle_id: string;
  rank: number;
  reason_why_suitable: string;
  specific_benefits: string[];
  styling_tips: string;
  what_to_tell_stylist: string;
  suitability_score: number;
}

export async function generateRecommendations(
  faceAnalysis: FaceAnalysisResult,
  candidateHairstyles: HairstyleData[],
  userPreferences: UserPreferences
): Promise<HairstyleRecommendation[]> {
  
  const systemPrompt = `Bạn là chuyên gia tư vấn kiểu tóc hàng đầu Việt Nam với 15 năm kinh nghiệm.
Bạn có kiến thức sâu về:
- Mối quan hệ giữa hình dạng khuôn mặt và kiểu tóc phù hợp
- Xu hướng tóc hiện tại (Korean style, Japanese style, Western trends)
- Kỹ thuật styling và bảo dưỡng tóc
- Cách tư vấn khách hàng một cách thân thiện và chính xác

Luôn trả về JSON thuần túy (không markdown).`;

  const userPrompt = `Dựa trên phân tích khuôn mặt và danh sách kiểu tóc, hãy chọn 10 kiểu phù hợp nhất và xếp hạng.

PHÂN TÍCH KHUÔN MẶT:
- Hình dạng mặt: ${faceAnalysis.face_shape} (độ tin cậy: ${Math.round(faceAnalysis.confidence_score * 100)}%)
- Đặc điểm: ${JSON.stringify(faceAnalysis.face_features, null, 2)}

SỞ THÍCH NGƯỜI DÙNG:
- Giới tính style mong muốn: ${userPreferences.preferred_style_gender}
- Độ dài ưa thích: ${userPreferences.preferred_lengths.join(', ') || 'không giới hạn'}
- Mức độ bảo dưỡng chấp nhận: ${userPreferences.budget_level}
- Tags muốn tránh: ${userPreferences.avoided_tags.join(', ') || 'không có'}

DANH SÁCH KIỂU TÓC ỨNG VIÊN:
${JSON.stringify(candidateHairstyles.map(h => ({
  id: h.id,
  name: h.name,
  gender: h.gender,
  length: h.length,
  suitable_face_shapes: h.suitable_face_shapes,
  tags: h.tags,
  maintenance_level: h.maintenance_level
})), null, 2)}

Trả về JSON array gồm 10 objects với schema:
[{
  "hairstyle_id": "uuid",
  "rank": 1-10,
  "reason_why_suitable": "Giải thích ngắn gọn (2-3 câu) tại sao kiểu này phù hợp với khuôn mặt này",
  "specific_benefits": ["lợi ích 1", "lợi ích 2", "lợi ích 3"],
  "styling_tips": "Mẹo styling cụ thể cho người này (1-2 câu)",
  "what_to_tell_stylist": "Câu nói để dùng khi đến tiệm tóc",
  "suitability_score": 0.0-1.0
}]

Chỉ trả về JSON array, không có text khác.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 3000,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const textContent = response.content.find((c) => c.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("No text response from Claude");
  }

  return JSON.parse(textContent.text) as HairstyleRecommendation[];
}
```

### 7.3 pgvector Similarity Search

```typescript
export async function findSimilarHairstyles(
  supabase: SupabaseClient,
  faceEmbedding: number[],
  filters: {
    gender?: string;
    lengths?: string[];
    avoided_tags?: string[];
    face_shape?: string;
  }
): Promise<HairstyleData[]> {
  
  // Dùng Supabase RPC để gọi PostgreSQL function
  const { data, error } = await supabase.rpc("search_hairstyles_by_similarity", {
    query_embedding: faceEmbedding,
    filter_gender: filters.gender || null,
    filter_lengths: filters.lengths || null,
    filter_face_shape: filters.face_shape || null,
    avoided_tags: filters.avoided_tags || [],
    match_count: 20,
  });

  if (error) throw error;
  return data;
}
```

**PostgreSQL RPC Function:**

```sql
CREATE OR REPLACE FUNCTION search_hairstyles_by_similarity(
  query_embedding vector(1536),
  filter_gender TEXT DEFAULT NULL,
  filter_lengths TEXT[] DEFAULT NULL,
  filter_face_shape TEXT DEFAULT NULL,
  avoided_tags TEXT[] DEFAULT '{}',
  match_count INT DEFAULT 20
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
  WHERE 
    h.is_published = TRUE
    AND (filter_gender IS NULL OR h.gender = filter_gender OR h.gender = 'unisex')
    AND (filter_lengths IS NULL OR h.length = ANY(filter_lengths))
    AND (filter_face_shape IS NULL OR filter_face_shape = ANY(h.suitable_face_shapes))
    AND NOT (h.tags && avoided_tags)  -- Không có tag nào bị tránh
  ORDER BY h.embedding <=> query_embedding
  LIMIT match_count;
END;
$$ LANGUAGE plpgsql;
```

---

## 8. API & Edge Functions

### 8.1 `POST /functions/v1/analyze-face`

**Mô tả:** Phân tích khuôn mặt và trả về gợi ý kiểu tóc.

**Headers:**
```
Authorization: Bearer <supabase_user_jwt>
Content-Type: application/json
```

**Request Body:**
```json
{
  "image_storage_path": "user-uploads/uuid/1234567890_abc.jpg",
  "preferences": {
    "preferred_style_gender": "female",
    "preferred_lengths": ["medium", "long"],
    "avoided_tags": ["curly"],
    "budget_level": "medium"
  }
}
```

**Response (200 OK):**
```json
{
  "analysis_id": "uuid-xxx",
  "face_shape": "oval",
  "confidence_score": 0.89,
  "face_features": {
    "jawline": "rounded",
    "cheekbones": "high",
    "forehead_width": "medium",
    "chin_type": "pointed",
    "skin_tone": "light",
    "estimated_age_range": "25-30",
    "glasses": false,
    "beard_visible": false
  },
  "recommendations": [
    {
      "rank": 1,
      "hairstyle_id": "uuid-yyy",
      "hairstyle_name": "Tóc Layer Dài Uốn Sóng",
      "thumbnail_url": "https://...",
      "reason_why_suitable": "Khuôn mặt oval của bạn rất linh hoạt và phù hợp với hầu hết các kiểu tóc. Tóc layer dài uốn sóng sẽ làm nổi bật xương gò má cao và tạo chiều sâu cho gương mặt.",
      "specific_benefits": [
        "Tôn lên vẻ nữ tính và thanh lịch",
        "Dễ styling theo nhiều cách khác nhau",
        "Phù hợp cả môi trường công sở và đi chơi"
      ],
      "styling_tips": "Dùng máy uốn 32mm tạo sóng từ giữa sợi tóc, tránh uốn phần chân tóc.",
      "what_to_tell_stylist": "Cho tôi cắt layer dài, giữ độ dài ngang vai, tạo sóng nhẹ từ giữa xuống.",
      "suitability_score": 0.95
    }
  ],
  "processing_time_ms": 4230
}
```

**Response (Error 400):**
```json
{
  "error": "INVALID_IMAGE",
  "message": "Ảnh không rõ mặt hoặc chất lượng quá thấp để phân tích.",
  "details": "Face not clearly visible in the image"
}
```

### 8.2 `POST /functions/v1/generate-tryon`

**Mô tả:** Tạo ảnh thử nghiệm kiểu tóc ảo. Yêu cầu tài khoản Premium.

**Request Body:**
```json
{
  "analysis_id": "uuid-xxx",
  "hairstyle_id": "uuid-yyy",
  "style_options": {
    "hair_color": "natural",
    "style_intensity": 0.7
  }
}
```

**Response (202 Accepted):**
```json
{
  "tryon_id": "uuid-zzz",
  "status": "processing",
  "estimated_time_seconds": 15,
  "realtime_channel": "tryon:uuid-zzz"
}
```

*Kết quả được trả về qua Supabase Realtime channel sau khi processing xong.*

### 8.3 `GET /rest/v1/hairstyles`

**Mô tả:** Lấy danh sách kiểu tóc (sử dụng trực tiếp Supabase PostgREST).

**Query params:**
```
?gender=eq.female
&length=in.(medium,long)
&is_published=eq.true
&order=bookmark_count.desc
&limit=20
&offset=0
```

---

## 9. Tính năng chi tiết

### 9.1 Upload & Image Validation

**Client-side validation (trước khi upload):**
- Định dạng chấp nhận: JPEG, PNG, WEBP, HEIC
- Kích thước tối đa: 10MB (trước compress)
- Kích thước tối thiểu: 200x200px
- Yêu cầu: Ảnh phải có khuôn mặt, mặt nhìn thẳng hoặc nghiêng nhẹ (< 30 độ)
- Compress tự động về tối đa 2MB trước khi upload

**Client-side code:**
```typescript
import imageCompression from "browser-image-compression";

export async function prepareImageForUpload(file: File): Promise<File> {
  // Validate format
  const validFormats = ["image/jpeg", "image/png", "image/webp", "image/heic"];
  if (!validFormats.includes(file.type)) {
    throw new Error("Định dạng ảnh không được hỗ trợ. Vui lòng dùng JPEG, PNG, hoặc WEBP.");
  }

  // Validate size
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Ảnh quá lớn. Vui lòng chọn ảnh dưới 10MB.");
  }

  // Compress
  const compressed = await imageCompression(file, {
    maxSizeMB: 2,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: "image/jpeg",
  });

  return compressed;
}
```

### 9.2 Face Shape Guide (UI)

Mỗi hình dạng khuôn mặt cần có:
- Minh họa SVG của hình dạng mặt
- Mô tả đặc điểm nhận dạng
- Danh sách kiểu tóc nên và không nên
- Ví dụ người nổi tiếng có cùng hình dạng

| Hình dạng | Đặc điểm | Kiểu tóc nên | Kiểu tóc tránh |
|---|---|---|---|
| **Oval** | Cân đối, đa năng nhất | Hầu hết kiểu tóc | Tóc quá phồng ở 2 bên |
| **Round** | Tròn đều, má đầy | Tóc thẳng, layer, tóc cao | Tóc bob, tóc ngắn ngang tai |
| **Square** | Góc hàm vuông, mạnh | Tóc gợn sóng, layer, bob dài | Tóc thẳng không có layer |
| **Heart** | Trán rộng, cằm nhọn | Bob chin-length, side sweep bangs | Tóc thêm volume ở trán |
| **Oblong** | Mặt dài, hẹp | Tóc ngang vai có layer, bangs | Tóc thẳng dài, middle part |
| **Diamond** | Gò má rộng nhất | Chin-length bob, side bangs | Tóc phồng ở gò má |

### 9.3 Hairstyle Catalog

Catalog cần có tối thiểu **200 kiểu tóc** khi launch:
- 100 kiểu nữ (phân bổ theo độ dài: 30 ngắn, 40 vừa, 30 dài)
- 70 kiểu nam (phân bổ: 30 ngắn, 25 vừa, 15 dài)
- 30 kiểu unisex

Mỗi kiểu tóc cần:
- Tối thiểu 3 ảnh tham khảo từ nhiều góc độ
- Mô tả chi tiết bằng tiếng Việt
- Tags đầy đủ để filter
- Embedding vector đã được generate

### 9.4 Bookmark & Collections

Người dùng có thể:
- Bookmark kiểu tóc vào collection mặc định "Yêu thích"
- Tạo collections tùy chỉnh (VD: "Cho đám cưới", "Casual", "Work")
- Thêm ghi chú riêng cho mỗi bookmark
- Chia sẻ collection với người khác (link public)

---

## 10. Authentication & Authorization

### Các phương thức đăng nhập

```typescript
// services/authService.ts

// 1. Google OAuth
export const signInWithGoogle = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
      scopes: "email profile",
    },
  });
  return { data, error };
};

// 2. Email + Password
export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

// 3. Magic Link (Email OTP)
export const signInWithMagicLink = async (email: string) => {
  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`,
    },
  });
  return { data, error };
};
```

### Protected Routes

```typescript
// components/ProtectedRoute.tsx
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requirePremium?: boolean;
}

export function ProtectedRoute({ children, requirePremium = false }: ProtectedRouteProps) {
  const { user, isLoading } = useAuthStore();
  const location = useLocation();

  if (isLoading) return <LoadingSpinner />;

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (requirePremium && !user.is_premium) {
    return <Navigate to="/upgrade" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
```

### Authorization Levels

| Feature | Anonymous | Free User | Premium User |
|---|---|---|---|
| Xem catalog kiểu tóc | ✅ | ✅ | ✅ |
| Phân tích khuôn mặt | ❌ | 3 lần/tháng | Không giới hạn |
| Xem gợi ý chi tiết | ❌ | Top 5 | Top 10 + lý do đầy đủ |
| Virtual try-on | ❌ | ❌ | 10 lần/tháng |
| Bookmark | ❌ | 20 kiểu | Không giới hạn |
| Lịch sử phân tích | ❌ | 7 ngày | Vô thời hạn |
| Export / Share | ❌ | ✅ | ✅ |

---

## 11. Storage Strategy

### Bucket Configuration

```typescript
// Supabase Storage Buckets

// 1. user-uploads (private)
// - Policy: chỉ owner mới read/write được
// - Max file size: 10MB
// - Allowed MIME types: image/jpeg, image/png, image/webp
// - Retention: 30 ngày sau đó tự xóa (cron job)
// - Path: {user_id}/{year}/{month}/{timestamp}_{uuid}.jpg

// 2. tryon-results (private)
// - Policy: chỉ owner mới read được
// - Signed URL: expires sau 48 giờ
// - Retention: 7 ngày
// - Path: {user_id}/{analysis_id}/{tryon_id}.jpg

// 3. hairstyle-catalog (public)
// - Policy: public read, admin-only write
// - CDN cached: 30 ngày
// - Path: {gender}/{length}/{hairstyle_slug}/{image_1.jpg, image_2.jpg, ...}
// - Thumbnail: {hairstyle_slug}/thumb.jpg (400x400, WebP)
```

### Image Processing Pipeline

```
Upload (raw) → Validation → Compression → Supabase Storage
                                              │
                              ┌───────────────┴─────────────────┐
                              │          Supabase Storage        │
                              │                                  │
                              │  user-uploads/                   │
                              │    {user_id}/                    │
                              │      {timestamp}_{uuid}.jpg      │
                              └──────────────────────────────────┘
                                              │
                                    Signed URL (1h)
                                              │
                                    Claude Vision API
                                              │
                                    Analysis complete
                                              │
                              ┌───────────────┴──────────────────┐
                              │  Storage cleanup after 30 days   │
                              │  (Supabase scheduled cron job)   │
                              └──────────────────────────────────┘
```

---

## 12. Firebase Integration

### Khởi tạo Firebase

```typescript
// services/firebase.ts
import { initializeApp } from "firebase/app";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { getRemoteConfig, fetchAndActivate, getString } from "firebase/remote-config";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const firebaseApp = initializeApp(firebaseConfig);
export const analytics = getAnalytics(firebaseApp);
export const messaging = getMessaging(firebaseApp);
export const remoteConfig = getRemoteConfig(firebaseApp);

// Remote Config defaults
remoteConfig.defaultConfig = {
  max_free_analyses_per_month: "3",
  enable_virtual_tryon: "false",
  recommendation_count_free: "5",
  recommendation_count_premium: "10",
  maintenance_banner_message: "",
};
```

### Analytics Events

```typescript
// lib/analytics.ts
import { logEvent } from "firebase/analytics";
import { analytics } from "@/services/firebase";

export const AnalyticsEvents = {
  // Onboarding
  SIGN_UP: "sign_up",
  LOGIN: "login",
  
  // Core features
  IMAGE_UPLOAD_START: "image_upload_start",
  IMAGE_UPLOAD_SUCCESS: "image_upload_success",
  IMAGE_UPLOAD_FAILED: "image_upload_failed",
  ANALYSIS_START: "analysis_start",
  ANALYSIS_COMPLETE: "analysis_complete",
  ANALYSIS_FAILED: "analysis_failed",
  
  // Engagement
  HAIRSTYLE_VIEW: "hairstyle_view",
  HAIRSTYLE_BOOKMARK: "hairstyle_bookmark",
  HAIRSTYLE_SHARE: "hairstyle_share",
  TRYON_START: "tryon_start",
  TRYON_COMPLETE: "tryon_complete",
  
  // Conversion
  UPGRADE_VIEW: "upgrade_page_view",
  UPGRADE_CLICK: "upgrade_click",
  PURCHASE_COMPLETE: "purchase",
} as const;

export function trackAnalysis(faceShape: string, processingTime: number) {
  logEvent(analytics, AnalyticsEvents.ANALYSIS_COMPLETE, {
    face_shape: faceShape,
    processing_time_ms: processingTime,
  });
}
```

### Push Notifications (FCM)

```typescript
// hooks/useNotifications.ts
import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "@/services/firebase";

export function useNotifications() {
  const requestPermission = async () => {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return null;

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
    });

    // Save token to Supabase user_preferences
    await supabase
      .from("user_preferences")
      .upsert({ user_id: currentUser.id, fcm_token: token });

    return token;
  };

  // Xử lý notification khi app đang mở (foreground)
  onMessage(messaging, (payload) => {
    if (payload.data?.type === "analysis_complete") {
      toast.success("Kết quả phân tích đã sẵn sàng! 🎉", {
        action: {
          label: "Xem ngay",
          onClick: () => navigate(`/results/${payload.data.analysis_id}`),
        },
      });
    }
  });

  return { requestPermission };
}
```

---

## 13. Frontend Architecture

### Routing Structure

```typescript
// router.tsx
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "auth", element: <AuthPage /> },
      { path: "auth/callback", element: <AuthCallbackPage /> },
      {
        path: "app",
        element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
        children: [
          { index: true, element: <Navigate to="upload" replace /> },
          { path: "upload", element: <UploadPage /> },
          { path: "results/:analysisId", element: <ResultsPage /> },
          { path: "hairstyle/:slug", element: <HairstyleDetailPage /> },
          { path: "bookmarks", element: <BookmarksPage /> },
          { path: "history", element: <HistoryPage /> },
          { path: "profile", element: <ProfilePage /> },
          {
            path: "tryon/:tryonId",
            element: (
              <ProtectedRoute requirePremium>
                <TryonPage />
              </ProtectedRoute>
            ),
          },
        ],
      },
    ],
  },
]);
```

### State Management

```typescript
// stores/analysisStore.ts
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface AnalysisState {
  currentAnalysis: FaceAnalysis | null;
  recommendations: HairstyleRecommendation[];
  isAnalyzing: boolean;
  uploadProgress: number;
  error: string | null;
  
  setCurrentAnalysis: (analysis: FaceAnalysis) => void;
  setRecommendations: (recs: HairstyleRecommendation[]) => void;
  setIsAnalyzing: (loading: boolean) => void;
  setUploadProgress: (progress: number) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAnalysisStore = create<AnalysisState>()(
  devtools(
    (set) => ({
      currentAnalysis: null,
      recommendations: [],
      isAnalyzing: false,
      uploadProgress: 0,
      error: null,
      
      setCurrentAnalysis: (analysis) => set({ currentAnalysis: analysis }),
      setRecommendations: (recs) => set({ recommendations: recs }),
      setIsAnalyzing: (loading) => set({ isAnalyzing: loading }),
      setUploadProgress: (progress) => set({ uploadProgress: progress }),
      setError: (error) => set({ error }),
      reset: () => set({ currentAnalysis: null, recommendations: [], isAnalyzing: false, uploadProgress: 0, error: null }),
    }),
    { name: "AnalysisStore" }
  )
);
```

### TanStack Query Setup

```typescript
// lib/queryClient.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 phút
      gcTime: 30 * 60 * 1000,        // 30 phút
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

// Query Keys
export const queryKeys = {
  hairstyles: {
    all: ["hairstyles"] as const,
    filtered: (filters: object) => ["hairstyles", filters] as const,
    detail: (slug: string) => ["hairstyles", slug] as const,
  },
  analyses: {
    all: (userId: string) => ["analyses", userId] as const,
    detail: (id: string) => ["analyses", "detail", id] as const,
  },
  bookmarks: (userId: string) => ["bookmarks", userId] as const,
} as const;
```

---

## 14. Security & Performance

### Security Checklist

- [x] Tất cả API keys lưu trong environment variables, không commit lên Git
- [x] Supabase RLS bật cho tất cả tables có user data
- [x] Edge Functions validate JWT token trước khi xử lý
- [x] Rate limiting: 10 requests/phút cho analyze-face endpoint
- [x] Input validation với Zod ở cả client và server
- [x] Image validation: kiểm tra MIME type thực sự (không chỉ extension)
- [x] Signed URLs cho private storage (expires 1 giờ)
- [x] Firebase App Check để chống bot abuse
- [x] CORS chỉ cho phép domain của app
- [x] Content Security Policy headers
- [x] Không log sensitive data (ảnh, personal info)

### Rate Limiting (Edge Function)

```typescript
// _shared/rateLimit.ts
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  userId: string,
  maxRequests: number = 10,
  windowMs: number = 60 * 1000
): boolean {
  const now = Date.now();
  const key = userId;
  const current = rateLimitMap.get(key);

  if (!current || now > current.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (current.count >= maxRequests) {
    return false; // Rate limit exceeded
  }

  current.count++;
  return true;
}
```

### Performance Optimization

**Frontend:**
- Lazy load các pages với `React.lazy()` và `Suspense`
- Virtualize danh sách dài (react-virtual)
- Preload critical images
- WebP format cho tất cả ảnh catalog
- Service Worker để cache static assets

**Database:**
- Index trên `user_id` và `created_at` cho queries phổ biến
- IVFFLAT index cho pgvector similarity search
- Connection pooling qua Supabase PgBouncer
- `EXPLAIN ANALYZE` định kỳ cho slow queries

**CDN:**
- Hairstyle catalog images qua Cloudflare CDN
- Cache-Control: `max-age=2592000` (30 ngày) cho catalog images
- Brotli compression cho static assets

---

## 15. Môi trường & Cấu hình

### Environment Variables

**File `.env.example` (commit lên Git):**
```bash
# Supabase
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Firebase
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
VITE_FIREBASE_VAPID_KEY=

# App
VITE_APP_URL=http://localhost:5173
VITE_APP_ENV=development

# --- Các biến sau chỉ dùng trong Supabase Edge Functions (không prefix VITE_) ---
# Lưu trong Supabase Dashboard > Edge Functions > Secrets

ANTHROPIC_API_KEY=
OPENAI_API_KEY=
REPLICATE_API_TOKEN=
FIREBASE_SERVER_KEY=
```

### Môi trường Deployment

| Environment | URL | Supabase Project | Branch |
|---|---|---|---|
| Development | localhost:5173 | hairmatch-dev | feature/* |
| Staging | staging.hairmatch.ai | hairmatch-staging | develop |
| Production | hairmatch.ai | hairmatch-prod | main |

---

## 16. Roadmap & Phân chia Sprint

### Phase 1: MVP (10 tuần)

**Sprint 1–2 (Tuần 1–2): Foundation**
- [ ] Khởi tạo repo, cấu trúc monorepo với pnpm workspaces
- [ ] Setup React + Vite + TypeScript + Tailwind + shadcn/ui
- [ ] Tạo Supabase project (dev + prod)
- [ ] Tạo Firebase project
- [ ] Implement authentication: Google OAuth + Email/Password
- [ ] Database migrations: tất cả tables + RLS policies
- [ ] Supabase Storage: tạo 3 buckets với policies
- [ ] Deploy frontend lên Vercel
- [ ] Setup CI/CD với GitHub Actions

**Sprint 3–4 (Tuần 3–4): Upload & AI Analysis**
- [ ] ImageUploader component (drag & drop, preview, compress)
- [ ] Upload ảnh lên Supabase Storage
- [ ] Supabase Edge Function: `analyze-face`
- [ ] Tích hợp Claude Vision API
- [ ] Lưu kết quả vào `face_analyses` table
- [ ] ResultsPage: hiển thị face shape + confidence
- [ ] Loading states và error handling

**Sprint 5–6 (Tuần 5–6): Recommendation Engine**
- [ ] Nhập dữ liệu: 200 kiểu tóc vào catalog
- [ ] Generate embeddings cho toàn bộ catalog
- [ ] pgvector similarity search function
- [ ] Tích hợp Claude Text API cho recommendations
- [ ] HairstyleGrid component với filter
- [ ] HairstyleCard + HairstyleDetail pages
- [ ] Firebase FCM push notifications

**Sprint 7–8 (Tuần 7–8): User Features**
- [ ] Bookmark system + Collections
- [ ] History page (lịch sử phân tích)
- [ ] Profile page + Edit profile
- [ ] User preferences settings
- [ ] Share functionality
- [ ] Responsive design polish

**Sprint 9–10 (Tuần 9–10): Testing & Launch**
- [ ] Firebase Analytics events
- [ ] Error monitoring với Sentry
- [ ] Performance audit + optimization
- [ ] Security audit
- [ ] Beta testing với 20–50 users
- [ ] Bug fixes
- [ ] Soft launch

### Phase 2: Growth (Tuần 11–20)

- Virtual try-on với Stable Diffusion
- Premium subscription (Stripe)
- Mobile-optimized PWA
- Tìm tiệm tóc gần nhất (Google Maps API)
- Trending hairstyles dashboard
- Rating & feedback cho recommendations

### Phase 3: Scale (Tuần 21+)

- React Native app (iOS + Android)
- Stylist/salon marketplace
- Booking system
- Community features (upload & share)
- B2B: API cho salon chains
- AI model fine-tuning cho thị trường Việt Nam

---

## 17. Chi phí ước tính

### Chi phí theo giai đoạn

**Phase 1 (0–1,000 users/tháng):**

| Service | Tier | Chi phí/tháng |
|---|---|---|
| Supabase | Free (500MB DB, 1GB Storage, 50K Edge invocations) | $0 |
| Firebase | Spark (FCM miễn phí, Analytics miễn phí) | $0 |
| Claude API | Pay-per-use (~$0.003/analysis) × 500 analyses | ~$1.50 |
| Vercel | Hobby | $0 |
| **Tổng** | | **~$1.50/tháng** |

**Phase 2 (1,000–10,000 users/tháng):**

| Service | Tier | Chi phí/tháng |
|---|---|---|
| Supabase | Pro ($25) | $25 |
| Firebase | Pay-as-you-go (thường miễn phí với scale này) | ~$5 |
| Claude API | ~$0.005/analysis × 5,000 analyses | ~$25 |
| OpenAI Embeddings | ~$0.0001/analysis × 5,000 | ~$0.50 |
| Replicate (try-on) | ~$0.02/image × 2,000 images | ~$40 |
| Vercel | Pro ($20) | $20 |
| Cloudflare | Free | $0 |
| Sentry | Free | $0 |
| **Tổng** | | **~$115/tháng** |

**Phase 3 (10,000+ users/tháng):**

| Service | Chi phí/tháng |
|---|---|
| Supabase Team | $599 |
| Claude API | ~$250 |
| Replicate | ~$400 |
| Firebase | ~$50 |
| Vercel | ~$150 |
| Cloudflare Pro | $20 |
| **Tổng** | **~$1,469/tháng** |

### Mô hình kiếm tiền

| Tier | Giá | Features |
|---|---|---|
| **Free** | $0/tháng | 3 phân tích/tháng, top 5 gợi ý, 20 bookmarks |
| **Premium** | 99,000 VNĐ/tháng | Không giới hạn phân tích, top 10 gợi ý đầy đủ, 10 try-on/tháng, không giới hạn bookmark |
| **Salon Partner** | 499,000 VNĐ/tháng | Tất cả Premium + listing trên app + booking widget |

---

## 18. Hướng dẫn cài đặt & chạy dự án

### Yêu cầu môi trường

```
Node.js >= 20.x
pnpm >= 9.x
Git >= 2.x
Supabase CLI >= 1.x
```

### Cài đặt

```bash
# 1. Clone repository
git clone https://github.com/your-org/hairmatch-ai.git
cd hairmatch-ai

# 2. Cài đặt dependencies
pnpm install

# 3. Copy env file
cp .env.example apps/web/.env.local
# Điền các giá trị vào .env.local

# 4. Khởi động Supabase local (cần Docker)
supabase start

# 5. Chạy migrations
supabase db push

# 6. Seed dữ liệu hairstyle catalog
pnpm run seed:hairstyles

# 7. Generate Supabase TypeScript types
pnpm run sync:types

# 8. Khởi động dev server
pnpm run dev
```

### Supabase Setup

```bash
# Tạo project mới trên supabase.com
# Lấy URL và anon key từ Settings > API

# Deploy Edge Functions
supabase functions deploy analyze-face
supabase functions deploy generate-tryon

# Set secrets cho Edge Functions
supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
supabase secrets set OPENAI_API_KEY=sk-...
supabase secrets set REPLICATE_API_TOKEN=r8_...
supabase secrets set FIREBASE_SERVER_KEY=...
```

### Firebase Setup

```bash
# Cài Firebase CLI
npm install -g firebase-tools

# Đăng nhập
firebase login

# Khởi tạo project (chọn Analytics, Messaging)
firebase init

# Lấy config từ Firebase Console > Project Settings > Your apps
```

### Deploy Production

```bash
# Deploy lên Vercel
vercel --prod

# Hoặc push lên main branch (GitHub Actions tự deploy)
git push origin main
```

---

## 19. Quy ước code & Git workflow

### Naming Conventions

```
Components:   PascalCase   → HairstyleCard.tsx
Hooks:        camelCase    → useHairstyles.ts
Services:     camelCase    → hairstyleService.ts
Types:        PascalCase   → HairstyleData
Constants:    UPPER_SNAKE  → MAX_FILE_SIZE_MB
CSS classes:  kebab-case   → hairstyle-card
Database:     snake_case   → hairstyle_recommendations
```

### Git Workflow

```
main                    ← Production (protected)
  └── develop           ← Staging
        ├── feature/upload-component
        ├── feature/ai-analysis
        ├── fix/image-compression-bug
        └── chore/update-dependencies
```

### Commit Message Convention (Conventional Commits)

```
feat(upload): add drag and drop support
fix(analysis): handle Claude API timeout gracefully
docs(readme): update installation steps
chore(deps): update @anthropic-ai/sdk to 0.24.0
refactor(store): simplify analysis state management
test(hairstyle): add unit tests for filter logic
```

### Code Review Checklist

- [ ] TypeScript: không có `any` type
- [ ] Không có `console.log` trong production code
- [ ] Error handling đầy đủ (loading, error, empty states)
- [ ] Mobile responsive
- [ ] Accessibility: aria-labels, keyboard navigation
- [ ] Analytics event được track cho feature mới
- [ ] Tests cho business logic quan trọng

---

## 20. Câu hỏi thường gặp (FAQ)

**Q: Tại sao chọn Supabase thay vì chỉ dùng Firebase?**

A: Supabase dùng PostgreSQL thực sự, cho phép pgvector (similarity search cho AI), relational queries phức tạp, và RLS granular. Firebase Firestore là NoSQL, không hỗ trợ vector search và khó làm complex queries. Chúng ta dùng Firebase chỉ cho những gì nó làm tốt nhất: push notifications, analytics, và remote config.

**Q: Tại sao dùng Claude thay vì GPT-4 Vision cho face analysis?**

A: Claude claude-sonnet-4-20250514 có khả năng instruction following tốt hơn khi cần output JSON có cấu trúc chặt chẽ. Với use case phân tích khuôn mặt, việc output đúng format JSON mà không cần parse phức tạp rất quan trọng. Ngoài ra Claude xử lý tốt tiếng Việt.

**Q: Virtual try-on sử dụng model gì?**

A: Phase 2 sẽ thử nghiệm với Stable Diffusion XL + ControlNet qua Replicate API. Nếu chất lượng không đủ tốt, sẽ chuyển sang sử dụng các model chuyên biệt như HairFast hoặc DALL-E 3 Image Editing.

**Q: Làm sao đảm bảo ảnh user được bảo mật?**

A: Ảnh upload được lưu trong private bucket, chỉ accessible qua signed URL có thời hạn 1 giờ. RLS đảm bảo chỉ owner của ảnh mới tạo được signed URL. Ảnh tự động xóa sau 30 ngày. Chúng ta không dùng ảnh user cho bất kỳ mục đích training AI nào.

**Q: Hệ thống có hỗ trợ nhiều ngôn ngữ không?**

A: MVP chỉ hỗ trợ tiếng Việt. Phase 2 sẽ thêm tiếng Anh. AI prompts và database đã được thiết kế để hỗ trợ i18n (có cột `name_en`, `description_en` trong bảng hairstyles).

**Q: Catalog 200 kiểu tóc lấy từ đâu?**

A: Sẽ thu thập từ nhiều nguồn: ảnh có license Creative Commons, hợp tác với các tiệm tóc uy tín, sử dụng stock photos từ Unsplash/Pexels. Mỗi ảnh phải có rõ ràng về bản quyền trước khi thêm vào catalog.

**Q: Làm sao test Edge Functions locally?**

A: Dùng `supabase functions serve` để chạy local, sau đó gọi qua `http://localhost:54321/functions/v1/analyze-face`. Supabase CLI hỗ trợ đầy đủ local development bao gồm cả PostgreSQL local.

---

*Tài liệu này được cập nhật liên tục theo tiến độ phát triển dự án.*

*Mọi thắc mắc hoặc đề xuất thay đổi, vui lòng tạo Issue trên GitHub hoặc thảo luận trong channel #hairmatch-dev trên Slack.*