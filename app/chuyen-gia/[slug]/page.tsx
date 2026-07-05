import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LinhVucBadge from "@/components/LinhVucBadge";
import { CHUYEN_GIA_MAU } from "@/lib/mock-data";

function layChuCai(hoTen: string) {
  const phan = hoTen.trim().split(" ");
  if (phan.length === 1) return phan[0].slice(0, 2).toUpperCase();
  return (phan[0][0] + phan[phan.length - 1][0]).toUpperCase();
}

export function generateStaticParams() {
  return CHUYEN_GIA_MAU.map((cg) => ({ slug: cg.slug }));
}

export default async function TrangHoSoChuyenGia({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chuyenGia = CHUYEN_GIA_MAU.find((cg) => cg.slug === slug);

  if (!chuyenGia) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-5 pt-10 pb-4">
          <Link
            href="/chuyen-gia"
            className="text-[13px] text-text-muted hover:text-ink"
          >
            ← Danh sách chuyên gia
          </Link>
        </section>

        <section className="max-w-4xl mx-auto px-5 py-6">
          <div className="flex flex-col md:flex-row gap-6 md:items-start">
            <div className="w-16 h-16 rounded-lg bg-ink flex items-center justify-center text-jade font-display text-[22px] flex-shrink-0">
              {layChuCai(chuyenGia.ho_ten)}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="font-display text-[28px] text-ink">
                    {chuyenGia.ho_ten}
                  </h1>
                  <p className="text-[15px] text-text-secondary mt-1">
                    {chuyenGia.chuc_danh}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {chuyenGia.linh_vuc.map((lv) => (
                    <LinhVucBadge key={lv} linhVuc={lv} />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-[13px] text-text-muted">
                <span>{chuyenGia.khu_vuc}</span>
                <span>{chuyenGia.so_nam_kinh_nghiem} năm kinh nghiệm</span>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-5 py-6 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-[15px] font-medium text-ink mb-2">
                Giới thiệu
              </h2>
              <p className="text-[14px] text-text-secondary leading-relaxed">
                {chuyenGia.gioi_thieu}
              </p>
            </div>

            <div>
              <h2 className="text-[15px] font-medium text-ink mb-3">
                Chuyên môn
              </h2>
              <div className="flex flex-wrap gap-2">
                {chuyenGia.chuyen_mon.map((cm) => (
                  <span
                    key={cm}
                    className="text-[13px] px-3 py-1.5 rounded-md bg-paper text-ink-mid"
                  >
                    {cm}
                  </span>
                ))}
              </div>
            </div>

            {chuyenGia.danh_gia.length > 0 && (
              <div>
                <h2 className="text-[15px] font-medium text-ink mb-3">
                  Nhận xét từ doanh nghiệp
                </h2>
                <div className="space-y-3">
                  {chuyenGia.danh_gia.map((dg, i) => (
                    <div
                      key={i}
                      className="border border-border rounded-xl p-4 bg-surface"
                    >
                      <p className="text-[14px] text-text-secondary leading-relaxed italic">
                        &ldquo;{dg.noi_dung}&rdquo;
                      </p>
                      <p className="text-[13px] text-text-muted mt-2">
                        — {dg.ten_doanh_nghiep}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="border border-border rounded-xl p-5 bg-surface">
              <h2 className="text-[14px] font-medium text-ink mb-3">
                Bằng cấp
              </h2>
              <ul className="space-y-1.5">
                {chuyenGia.bang_cap.map((bc) => (
                  <li key={bc} className="text-[13px] text-text-secondary">
                    {bc}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-border rounded-xl p-5 bg-surface">
              <h2 className="text-[14px] font-medium text-ink mb-3">
                Chứng chỉ
              </h2>
              <ul className="space-y-1.5">
                {chuyenGia.chung_chi.map((cc) => (
                  <li key={cc} className="text-[13px] text-text-secondary">
                    {cc}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/lien-he?chuyen_gia=${encodeURIComponent(chuyenGia.ho_ten)}`}
              className="block text-center bg-ink text-paper-light py-3 rounded-md text-[14px] font-medium hover:bg-ink-mid transition-colors"
            >
              Liên hệ chuyên gia này
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
