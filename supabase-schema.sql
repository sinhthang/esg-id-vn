-- Chạy file này trong Supabase SQL Editor để tạo bảng cần thiết.

-- Bảng chuyên gia
create table if not exists chuyen_gia (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  ho_ten text not null,
  chuc_danh text not null,
  linh_vuc text[] not null default '{}',
  chuyen_mon text[] not null default '{}',
  khu_vuc text not null,
  so_nam_kinh_nghiem int not null default 0,
  gioi_thieu text not null default '',
  bang_cap text[] not null default '{}',
  chung_chi text[] not null default '{}',
  anh_dai_dien_url text,
  noi_bat boolean not null default false,
  created_at timestamptz not null default now()
);

-- Bảng đánh giá từ doanh nghiệp
create table if not exists danh_gia (
  id uuid primary key default gen_random_uuid(),
  chuyen_gia_id uuid references chuyen_gia(id) on delete cascade,
  ten_doanh_nghiep text not null,
  noi_dung text not null,
  created_at timestamptz not null default now()
);

-- Bảng lưu thông tin liên hệ (lead) từ form
create table if not exists lien_he (
  id uuid primary key default gen_random_uuid(),
  ten text not null,
  email text not null,
  so_dien_thoai text not null,
  ten_doanh_nghiep text,
  noi_dung text not null,
  chuyen_gia_quan_tam text,
  da_xu_ly boolean not null default false,
  created_at timestamptz not null default now()
);

-- Bật Row Level Security (RLS) — chỉ cho phép đọc công khai bảng chuyên gia,
-- việc ghi dữ liệu (thêm/sửa) chỉ thực hiện qua service role key ở server.
alter table chuyen_gia enable row level security;
alter table danh_gia enable row level security;
alter table lien_he enable row level security;

create policy "Cho phép đọc công khai chuyên gia"
  on chuyen_gia for select
  using (true);

create policy "Cho phép đọc công khai đánh giá"
  on danh_gia for select
  using (true);

-- Bảng lien_he KHÔNG có policy select công khai — chỉ server (service role) đọc được.
