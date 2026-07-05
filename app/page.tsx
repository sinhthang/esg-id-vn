import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChuyenGiaCard from "@/components/ChuyenGiaCard";
import { CHUYEN_GIA_MAU } from "@/lib/mock-data";

export default function TrangChu() {
  const chuyenGiaNoiBat = CHUYEN_GIA_MAU.filter((cg) => cg.noi_bat).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-paper">
          <div className="max-w-6xl mx-auto px-5 py-20 md:py-28">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-ink-mid mb-4 tracking-wide">
                Mạng lưới chuyên gia ESG tại Việt Nam
              </p>
              <h1 className="font-display text-[36px] md:text-[46px] leading-[1.15] text-ink">
                Tìm đúng chuyên gia ESG cho doanh nghiệp của bạn
              </h1>
              <p className="text-[16px] md:text-[17px] text-text-secondary mt-5 leading-relaxed max-w-xl">
                Kết nối với các chuyên gia được xác minh trong lĩnh vực môi
                trường, xã hội và quản trị — lọc theo chuyên môn, khu vực và
                kinh nghiệm thực tế.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/chuyen-gia"
                  className="bg-ink text-paper-light px-6 py-3 rounded-md text-[14px] font-medium hover:bg-ink-mid transition-colors"
                >
                  Tìm chuyên gia
                </Link>
                <Link
                  href="/dich-vu-chung-nhan"
                  className="border border-ink text-ink px-6 py-3 rounded-md text-[14px] font-medium hover:bg-ink hover:text-paper-light transition-colors"
                >
                  Dịch vụ chứng nhận ESG
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Lĩnh vực E S G */}
        <section className="max-w-6xl mx-auto px-5 py-16">
          <h2 className="font-display text-[24px] text-ink mb-8">
            Ba lĩnh vực, một chuẩn xác minh
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="border border-border rounded-xl p-6 bg-surface">
              <span
                className="inline-block text-[12px] font-medium px-2.5 py-1 rounded mb-4"
                style={{ background: "#E1F5EE", color: "#085041" }}
              >
                E · Môi trường
              </span>
              <p className="text-[14px] text-text-secondary leading-relaxed">
                Kiểm kê khí nhà kính, quản lý phát thải carbon, năng lượng
                tái tạo và sử dụng tài nguyên bền vững.
              </p>
            </div>
            <div className="border border-border rounded-xl p-6 bg-surface">
              <span
                className="inline-block text-[12px] font-medium px-2.5 py-1 rounded mb-4"
                style={{ background: "#EEEDFE", color: "#3C3489" }}
              >
                S · Xã hội
              </span>
              <p className="text-[14px] text-text-secondary leading-relaxed">
                Chính sách lao động, an toàn nghề nghiệp, chuỗi cung ứng có
                trách nhiệm và quan hệ cộng đồng.
              </p>
            </div>
            <div className="border border-border rounded-xl p-6 bg-surface">
              <span
                className="inline-block text-[12px] font-medium px-2.5 py-1 rounded mb-4"
                style={{ background: "#FAEEDA", color: "#633806" }}
              >
                G · Quản trị
              </span>
              <p className="text-[14px] text-text-secondary leading-relaxed">
                Minh bạch tài chính, quản trị rủi ro, đạo đức kinh doanh và
                cơ cấu tổ chức doanh nghiệp.
              </p>
            </div>
          </div>
        </section>

        {/* Chuyên gia nổi bật */}
        <section className="max-w-6xl mx-auto px-5 py-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-[24px] text-ink">
              Chuyên gia tiêu biểu
            </h2>
            <Link
              href="/chuyen-gia"
              className="text-[14px] text-ink-mid hover:text-ink font-medium"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {chuyenGiaNoiBat.map((cg) => (
              <ChuyenGiaCard key={cg.id} chuyenGia={cg} />
            ))}
          </div>
        </section>

        {/* CTA dịch vụ chứng nhận */}
        <section className="max-w-6xl mx-auto px-5 pb-20">
          <div className="bg-ink rounded-2xl px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-lg">
              <h2 className="font-display text-[26px] text-paper-light leading-snug">
                Cần chứng nhận ESG quốc tế cho doanh nghiệp?
              </h2>
              <p className="text-[15px] text-paper mt-3 leading-relaxed opacity-90">
                Chúng tôi cung cấp dịch vụ tư vấn và cấp chứng nhận ESG theo
                tiêu chuẩn quốc tế, đồng hành cùng doanh nghiệp từ đánh giá
                đến chứng nhận.
              </p>
            </div>
            <Link
              href="/dich-vu-chung-nhan"
              className="bg-jade text-ink px-6 py-3 rounded-md text-[14px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap self-start md:self-auto"
            >
              Tìm hiểu dịch vụ
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
