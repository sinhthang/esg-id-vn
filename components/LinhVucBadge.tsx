import { LinhVuc, LINH_VUC_LABEL } from "@/lib/types";

const MAU_SAC: Record<LinhVuc, { bg: string; text: string }> = {
  E: { bg: "#E1F5EE", text: "#085041" },
  S: { bg: "#EEEDFE", text: "#3C3489" },
  G: { bg: "#FAEEDA", text: "#633806" },
};

export default function LinhVucBadge({ linhVuc }: { linhVuc: LinhVuc }) {
  const mau = MAU_SAC[linhVuc];
  const nhan = LINH_VUC_LABEL[linhVuc];
  return (
    <span
      className="text-[11px] font-medium px-2.5 py-1 rounded whitespace-nowrap"
      style={{ background: mau.bg, color: mau.text }}
    >
      {linhVuc} · {nhan.vi}
    </span>
  );
}
