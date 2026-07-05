import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { taoSupabaseServer } from "@/lib/supabase-server";

const lienHeSchema = z.object({
  ten: z.string().min(2, "Vui lòng nhập họ tên"),
  email: z.string().email("Email không hợp lệ"),
  so_dien_thoai: z.string().min(8, "Số điện thoại không hợp lệ"),
  ten_doanh_nghiep: z.string().optional(),
  noi_dung: z.string().min(5, "Vui lòng mô tả nhu cầu của bạn"),
  chuyen_gia_quan_tam: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const ketQua = lienHeSchema.safeParse(body);

  if (!ketQua.success) {
    return NextResponse.json(
      { loi: ketQua.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" },
      { status: 400 }
    );
  }

  const data = ketQua.data;

  // 1. Lưu vào database (nếu đã cấu hình Supabase)
  const supabase = taoSupabaseServer();
  if (supabase) {
    const { error } = await supabase.from("lien_he").insert({
      ten: data.ten,
      email: data.email,
      so_dien_thoai: data.so_dien_thoai,
      ten_doanh_nghiep: data.ten_doanh_nghiep ?? null,
      noi_dung: data.noi_dung,
      chuyen_gia_quan_tam: data.chuyen_gia_quan_tam ?? null,
    });
    if (error) {
      console.error("Lỗi lưu database:", error.message);
    }
  }

  // 2. Gửi email thông báo (nếu đã cấu hình Resend)
  const resendApiKey = process.env.RESEND_API_KEY;
  const emailNhan = process.env.LIEN_HE_EMAIL_NHAN;

  if (resendApiKey && emailNhan) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: "esg.id.vn <lien-he@esg.id.vn>",
        to: emailNhan,
        subject: `Liên hệ mới từ ${data.ten}`,
        text: [
          `Họ tên: ${data.ten}`,
          `Email: ${data.email}`,
          `Số điện thoại: ${data.so_dien_thoai}`,
          `Doanh nghiệp: ${data.ten_doanh_nghiep || "(không có)"}`,
          `Quan tâm chuyên gia: ${data.chuyen_gia_quan_tam || "(không có)"}`,
          ``,
          `Nội dung:`,
          data.noi_dung,
        ].join("\n"),
      });
    } catch (err) {
      console.error("Lỗi gửi email:", err);
    }
  }

  return NextResponse.json({ thanh_cong: true });
}
