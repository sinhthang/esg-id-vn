import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormLienHe from "@/components/FormLienHe";
import { THONG_TIN_LIEN_HE } from "@/lib/contact-info";

export const metadata = {
  title: "Liên hệ — esg.id.vn",
};

export default async function TrangLienHe({
  searchParams,
}: {
  searchParams: Promise<{ chuyen_gia?: string }>;
}) {
  const { chuyen_gia } = await searchParams;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-5 pt-14 pb-4">
          <h1 className="font-display text-[28px] text-ink">Liên hệ</h1>
          <p className="text-[15px] text-text-secondary mt-2 max-w-xl">
            Để lại thông tin, đội ngũ esg.id.vn sẽ kết nối bạn với chuyên gia
            phù hợp hoặc tư vấn dịch vụ chứng nhận ESG.
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-5 py-8 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <FormLienHe chuyenGiaMacDinh={chuyen_gia ?? ""} />
          </div>

          <div className="space-y-6">
            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[13px] font-medium text-ink mb-3">
                Thông tin liên hệ
              </p>
              <ul className="space-y-3">
                <li>
                  <p className="text-[12px] text-text-muted">Điện thoại</p>
                  <a
                    href={`tel:${THONG_TIN_LIEN_HE.dien_thoai_href}`}
                    className="text-[14px] text-ink-mid hover:text-ink"
                  >
                    {THONG_TIN_LIEN_HE.dien_thoai}
                  </a>
                </li>
                <li>
                  <p className="text-[12px] text-text-muted">Email</p>
                  <a
                    href={`mailto:${THONG_TIN_LIEN_HE.email}`}
                    className="text-[14px] text-ink-mid hover:text-ink"
                  >
                    {THONG_TIN_LIEN_HE.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[13px] font-medium text-ink mb-3">
                {THONG_TIN_LIEN_HE.dia_chi_tru_so.ten}
              </p>
              <p className="text-[13px] text-text-secondary leading-relaxed">
                {THONG_TIN_LIEN_HE.dia_chi_tru_so.diachi}
              </p>
            </div>

            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[13px] font-medium text-ink mb-3">
                {THONG_TIN_LIEN_HE.dia_chi_chi_nhanh.ten}
              </p>
              <p className="text-[13px] text-text-secondary leading-relaxed">
                {THONG_TIN_LIEN_HE.dia_chi_chi_nhanh.diachi}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
