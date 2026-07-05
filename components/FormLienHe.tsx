"use client";

import { useState } from "react";

type TrangThai = "san_sang" | "dang_gui" | "thanh_cong" | "loi";

export default function FormLienHe({
  chuyenGiaMacDinh = "",
}: {
  chuyenGiaMacDinh?: string;
}) {
  const [trangThai, setTrangThai] = useState<TrangThai>("san_sang");
  const [thongBaoLoi, setThongBaoLoi] = useState("");

  async function xuLyGui(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTrangThai("dang_gui");
    setThongBaoLoi("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      ten: fd.get("ten"),
      email: fd.get("email"),
      so_dien_thoai: fd.get("so_dien_thoai"),
      ten_doanh_nghiep: fd.get("ten_doanh_nghiep"),
      noi_dung: fd.get("noi_dung"),
      chuyen_gia_quan_tam: fd.get("chuyen_gia_quan_tam"),
    };

    try {
      const res = await fetch("/api/lien-he", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setThongBaoLoi(data.loi || "Có lỗi xảy ra, vui lòng thử lại.");
        setTrangThai("loi");
        return;
      }
      setTrangThai("thanh_cong");
      form.reset();
    } catch {
      setThongBaoLoi("Không thể gửi yêu cầu. Vui lòng kiểm tra kết nối mạng.");
      setTrangThai("loi");
    }
  }

  if (trangThai === "thanh_cong") {
    return (
      <div className="border border-border rounded-xl p-8 bg-surface text-center">
        <p className="text-[16px] font-medium text-ink">Đã gửi yêu cầu</p>
        <p className="text-[14px] text-text-secondary mt-2">
          Cảm ơn bạn đã liên hệ. Đội ngũ esg.id.vn sẽ phản hồi trong thời
          gian sớm nhất.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={xuLyGui} className="space-y-4">
      <input type="hidden" name="chuyen_gia_quan_tam" value={chuyenGiaMacDinh} />

      {chuyenGiaMacDinh && (
        <div className="text-[13px] bg-jade-light text-ink px-4 py-2.5 rounded-md">
          Yêu cầu liên hệ với: <strong className="font-medium">{chuyenGiaMacDinh}</strong>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] text-text-secondary mb-1.5">
            Họ tên *
          </label>
          <input
            name="ten"
            required
            minLength={2}
            className="w-full h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
          />
        </div>
        <div>
          <label className="block text-[13px] text-text-secondary mb-1.5">
            Doanh nghiệp
          </label>
          <input
            name="ten_doanh_nghiep"
            className="w-full h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] text-text-secondary mb-1.5">
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
          />
        </div>
        <div>
          <label className="block text-[13px] text-text-secondary mb-1.5">
            Số điện thoại *
          </label>
          <input
            name="so_dien_thoai"
            required
            minLength={8}
            className="w-full h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
          />
        </div>
      </div>

      <div>
        <label className="block text-[13px] text-text-secondary mb-1.5">
          Nội dung / nhu cầu *
        </label>
        <textarea
          name="noi_dung"
          required
          minLength={5}
          rows={4}
          placeholder="Mô tả ngắn gọn nhu cầu tìm chuyên gia hoặc chứng nhận ESG của bạn..."
          className="w-full px-4 py-3 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong resize-none"
        />
      </div>

      {trangThai === "loi" && (
        <p className="text-[13px] text-danger">{thongBaoLoi}</p>
      )}

      <button
        type="submit"
        disabled={trangThai === "dang_gui"}
        className="bg-ink text-paper-light px-6 py-3 rounded-md text-[14px] font-medium hover:bg-ink-mid transition-colors disabled:opacity-60"
      >
        {trangThai === "dang_gui" ? "Đang gửi..." : "Gửi yêu cầu"}
      </button>
    </form>
  );
}
