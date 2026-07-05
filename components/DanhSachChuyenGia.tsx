"use client";

import { useMemo, useState } from "react";
import { ChuyenGia, LinhVuc, LINH_VUC_LABEL } from "@/lib/types";
import ChuyenGiaCard from "./ChuyenGiaCard";

const LINH_VUC_LIST: LinhVuc[] = ["E", "S", "G"];

export default function DanhSachChuyenGia({
  chuyenGiaList,
}: {
  chuyenGiaList: ChuyenGia[];
}) {
  const [linhVucChon, setLinhVucChon] = useState<LinhVuc | "TAT_CA">("TAT_CA");
  const [tuKhoa, setTuKhoa] = useState("");

  const khuVucList = useMemo(() => {
    const s = new Set(chuyenGiaList.map((cg) => cg.khu_vuc));
    return Array.from(s);
  }, [chuyenGiaList]);
  const [khuVucChon, setKhuVucChon] = useState<string>("TAT_CA");

  const ketQua = chuyenGiaList.filter((cg) => {
    if (linhVucChon !== "TAT_CA" && !cg.linh_vuc.includes(linhVucChon)) {
      return false;
    }
    if (khuVucChon !== "TAT_CA" && cg.khu_vuc !== khuVucChon) {
      return false;
    }
    if (tuKhoa.trim()) {
      const q = tuKhoa.trim().toLowerCase();
      const gop = (
        cg.ho_ten +
        " " +
        cg.chuc_danh +
        " " +
        cg.chuyen_mon.join(" ")
      ).toLowerCase();
      if (!gop.includes(q)) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <input
          type="text"
          value={tuKhoa}
          onChange={(e) => setTuKhoa(e.target.value)}
          placeholder="Tìm theo tên, chuyên môn..."
          className="flex-1 h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
        />
        <select
          value={linhVucChon}
          onChange={(e) => setLinhVucChon(e.target.value as LinhVuc | "TAT_CA")}
          className="h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
        >
          <option value="TAT_CA">Tất cả lĩnh vực</option>
          {LINH_VUC_LIST.map((lv) => (
            <option key={lv} value={lv}>
              {lv} · {LINH_VUC_LABEL[lv].vi}
            </option>
          ))}
        </select>
        <select
          value={khuVucChon}
          onChange={(e) => setKhuVucChon(e.target.value)}
          className="h-11 px-4 rounded-md border border-border bg-surface text-[14px] focus:outline-none focus:border-border-strong"
        >
          <option value="TAT_CA">Tất cả khu vực</option>
          {khuVucList.map((kv) => (
            <option key={kv} value={kv}>
              {kv}
            </option>
          ))}
        </select>
      </div>

      <p className="text-[13px] text-text-muted mb-4">
        {ketQua.length} chuyên gia
      </p>

      {ketQua.length === 0 ? (
        <div className="border border-dashed border-border rounded-xl py-16 text-center">
          <p className="text-[15px] text-text-secondary">
            Không tìm thấy chuyên gia phù hợp.
          </p>
          <p className="text-[13px] text-text-muted mt-1">
            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {ketQua.map((cg) => (
            <ChuyenGiaCard key={cg.id} chuyenGia={cg} />
          ))}
        </div>
      )}
    </div>
  );
}
