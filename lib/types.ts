export type LinhVuc = "E" | "S" | "G";

export type ChuyenGia = {
  id: string;
  slug: string;
  ho_ten: string;
  chuc_danh: string;
  linh_vuc: LinhVuc[];
  chuyen_mon: string[];
  khu_vuc: string;
  so_nam_kinh_nghiem: number;
  gioi_thieu: string;
  bang_cap: string[];
  chung_chi: string[];
  anh_dai_dien_url: string | null;
  danh_gia: {
    ten_doanh_nghiep: string;
    noi_dung: string;
  }[];
  noi_bat: boolean;
};

export const LINH_VUC_LABEL: Record<LinhVuc, { vi: string; en: string }> = {
  E: { vi: "Môi trường", en: "Environmental" },
  S: { vi: "Xã hội", en: "Social" },
  G: { vi: "Quản trị", en: "Governance" },
};
