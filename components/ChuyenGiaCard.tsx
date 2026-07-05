import Link from "next/link";
import { ChuyenGia } from "@/lib/types";
import LinhVucBadge from "./LinhVucBadge";

function layChuCai(hoTen: string) {
  const phan = hoTen.trim().split(" ");
  if (phan.length === 1) return phan[0].slice(0, 2).toUpperCase();
  return (phan[0][0] + phan[phan.length - 1][0]).toUpperCase();
}

export default function ChuyenGiaCard({ chuyenGia }: { chuyenGia: ChuyenGia }) {
  return (
    <Link
      href={`/chuyen-gia/${chuyenGia.slug}`}
      className="block bg-surface border border-border rounded-xl p-5 hover:border-border-strong hover:shadow-sm transition-all"
    >
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-lg bg-ink flex items-center justify-center text-jade font-display text-[16px] flex-shrink-0">
          {layChuCai(chuyenGia.ho_ten)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-[15px] text-text-primary">
                {chuyenGia.ho_ten}
              </p>
              <p className="text-[13px] text-text-secondary mt-0.5">
                {chuyenGia.chuc_danh}
              </p>
            </div>
            <div className="flex gap-1.5 flex-shrink-0">
              {chuyenGia.linh_vuc.map((lv) => (
                <LinhVucBadge key={lv} linhVuc={lv} />
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[12px] text-text-muted">
            <span className="inline-flex items-center gap-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {chuyenGia.khu_vuc}
            </span>
            <span className="inline-flex items-center gap-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.5 5.8 21 7 14 2 9.3 9 8.5Z" />
              </svg>
              {chuyenGia.so_nam_kinh_nghiem} năm kinh nghiệm
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
