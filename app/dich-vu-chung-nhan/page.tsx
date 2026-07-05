import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Dịch vụ tư vấn ESG — esg.id.vn",
  description:
    "esg.id.vn tư vấn doanh nghiệp đạt chứng nhận ESG quốc tế Synesgy, lập báo cáo kiểm kê khí nhà kính và kiểm toán năng lượng.",
};

const QUY_TRINH_SYNESGY = [
  { tieu_de: "Đăng ký tài khoản", mo_ta: "Khởi tạo hồ sơ doanh nghiệp trên nền tảng đánh giá." },
  { tieu_de: "Hoàn thành bộ câu hỏi", mo_ta: "Trả lời bộ câu hỏi theo tiêu chuẩn GRI và đặc thù ngành, có đội ngũ esg.id.vn hỗ trợ giải thích từng câu hỏi." },
  { tieu_de: "Xác thực & phân tích", mo_ta: "Dữ liệu được kiểm định chất lượng và phân tích bởi đội ngũ chuyên trách." },
  { tieu_de: "Điểm ESG", mo_ta: "Doanh nghiệp nhận điểm đánh giá mức độ thực hành ESG." },
  { tieu_de: "Chứng nhận & kế hoạch hành động", mo_ta: "Nhận báo cáo, chứng nhận ESG có giá trị quốc tế trong 12 tháng, cùng kế hoạch cải thiện." },
];

const QUY_TRINH_KIEM_KE = [
  { tieu_de: "Tư vấn ban đầu", mo_ta: "Tư vấn pháp lý theo Nghị định 06/2022/NĐ-CP, lộ trình và mức phát thải cần lưu ý." },
  { tieu_de: "Khảo sát & báo giá", mo_ta: "Thu thập thông tin sơ bộ về năng lượng, quy mô sản xuất và xây dựng báo giá phù hợp." },
  { tieu_de: "Thu thập dữ liệu", mo_ta: "Khảo sát tại cơ sở, xác định nguồn phát thải Scope 1, Scope 2 (và Scope 3 nếu cần)." },
  { tieu_de: "Phân tích & kiểm kê", mo_ta: "Tính toán phát thải theo tiêu chuẩn IPCC 2006 / ISO 14064, xác minh và hiệu chỉnh dữ liệu." },
  { tieu_de: "Báo cáo & bàn giao", mo_ta: "Lập báo cáo theo Mẫu số 06, Nghị định 06/2022, bàn giao bản chính thức." },
  { tieu_de: "Hỗ trợ sau dự án", mo_ta: "Đồng hành đến khi báo cáo được thẩm định thông qua, tư vấn giải pháp giảm phát thải." },
];

const NOI_DUNG_KIEM_TOAN = [
  "Khảo sát, đo lường, thu thập số liệu về tình hình sử dụng năng lượng",
  "Phân tích, tính toán và đánh giá hiệu quả sử dụng năng lượng",
  "Đánh giá tiềm năng tiết kiệm năng lượng",
  "Đề xuất các giải pháp tiết kiệm năng lượng",
  "Phân tích hiệu quả đầu tư cho các giải pháp đề xuất",
];

export default function TrangDichVuChungNhan() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-paper">
          <div className="max-w-4xl mx-auto px-5 py-16">
            <p className="text-[13px] font-medium text-ink-mid mb-3">
              Dịch vụ tư vấn ESG
            </p>
            <h1 className="font-display text-[32px] md:text-[38px] text-ink leading-tight max-w-2xl">
              Đồng hành cùng doanh nghiệp trên hành trình ESG
            </h1>
            <p className="text-[15px] text-text-secondary mt-4 max-w-xl leading-relaxed">
              esg.id.vn là đội ngũ chuyên gia tư vấn, hỗ trợ doanh nghiệp Việt
              Nam đạt chứng nhận ESG quốc tế Synesgy, lập báo cáo kiểm kê khí
              nhà kính và kiểm toán năng lượng theo đúng quy định pháp luật
              hiện hành.
            </p>
            <Link
              href="/lien-he"
              className="inline-block mt-7 bg-ink text-paper-light px-6 py-3 rounded-md text-[14px] font-medium hover:bg-ink-mid transition-colors"
            >
              Nhận tư vấn miễn phí
            </Link>
          </div>
        </section>

        {/* Dịch vụ 1: Chứng nhận Synesgy */}
        <section className="max-w-4xl mx-auto px-5 py-16">
          <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
            <h2 className="font-display text-[24px] text-ink">
              Tư vấn chứng nhận ESG Synesgy
            </h2>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-jade-light text-ink whitespace-nowrap">
              Được GRI cấp phép
            </span>
          </div>
          <p className="text-[14px] text-text-secondary leading-relaxed max-w-2xl">
            Synesgy là nền tảng đánh giá và chấm điểm mức độ thực hành kinh
            doanh bền vững, cấp chứng nhận ESG có giá trị quốc tế cho doanh
            nghiệp trong chuỗi cung ứng toàn cầu. esg.id.vn là đội ngũ tư vấn
            độc lập, đồng hành cùng doanh nghiệp hoàn thành quy trình đánh
            giá trên nền tảng này — từ trả lời bộ câu hỏi, chuẩn bị hồ sơ, đến
            nhận chứng nhận và kế hoạch hành động.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3 mt-8">
            {QUY_TRINH_SYNESGY.map((buoc, i) => (
              <div key={buoc.tieu_de} className="border border-border rounded-xl p-4 bg-surface">
                <p className="font-display text-[18px] text-jade">
                  {String.fromCharCode(65 + i)}
                </p>
                <p className="text-[13px] text-text-primary mt-2 font-medium leading-snug">
                  {buoc.tieu_de}
                </p>
                <p className="text-[12px] text-text-muted mt-1 leading-relaxed">
                  {buoc.mo_ta}
                </p>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[14px] font-medium text-ink mb-1">Giảm thiểu rủi ro</p>
              <p className="text-[13px] text-text-secondary leading-relaxed">
                Minh bạch và tuân thủ tiêu chuẩn, tránh rủi ro pháp lý và tài chính.
              </p>
            </div>
            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[14px] font-medium text-ink mb-1">Mở rộng cơ hội thị trường</p>
              <p className="text-[13px] text-text-secondary leading-relaxed">
                Thu hút khách hàng và nhà đầu tư quan tâm đến phát triển bền vững.
              </p>
            </div>
            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[14px] font-medium text-ink mb-1">Tăng lợi thế cạnh tranh</p>
              <p className="text-[13px] text-text-secondary leading-relaxed">
                Thể hiện cam kết nhất quán với trách nhiệm xã hội và môi trường.
              </p>
            </div>
            <div className="border border-border rounded-xl p-5 bg-surface">
              <p className="text-[14px] font-medium text-ink mb-1">Tiếp cận nguồn vốn xanh</p>
              <p className="text-[13px] text-text-secondary leading-relaxed">
                Mở ra cơ hội tiếp cận vốn ưu đãi dành cho doanh nghiệp bền vững.
              </p>
            </div>
          </div>
        </section>

        {/* Dịch vụ 2: Kiểm kê khí nhà kính */}
        <section className="max-w-4xl mx-auto px-5 py-16 border-t border-border">
          <h2 className="font-display text-[24px] text-ink mb-2">
            Lập báo cáo kiểm kê khí nhà kính
          </h2>
          <p className="text-[14px] text-text-secondary leading-relaxed max-w-2xl">
            Tư vấn kiểm kê khí nhà kính toàn diện theo tiêu chuẩn IPCC 2006 và
            ISO 14064, đúng quy định tại Nghị định 06/2022/NĐ-CP — áp dụng cho
            doanh nghiệp có mức phát thải từ 3.000 tấn CO2 tương đương/năm trở
            lên hoặc thuộc danh mục cơ sở phải thực hiện kiểm kê.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8">
            {QUY_TRINH_KIEM_KE.map((buoc, i) => (
              <div key={buoc.tieu_de} className="border border-border rounded-xl p-4 bg-surface">
                <p className="font-display text-[18px] text-jade">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="text-[13px] text-text-primary mt-2 font-medium leading-snug">
                  {buoc.tieu_de}
                </p>
                <p className="text-[12px] text-text-muted mt-1 leading-relaxed">
                  {buoc.mo_ta}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dịch vụ 3: Kiểm toán năng lượng */}
        <section className="max-w-4xl mx-auto px-5 py-16 border-t border-border">
          <h2 className="font-display text-[24px] text-ink mb-2">
            Lập báo cáo kiểm toán năng lượng
          </h2>
          <p className="text-[14px] text-text-secondary leading-relaxed max-w-2xl">
            Thực hiện theo Luật số 50/2010/QH12 và Thông tư 25/2020/TT-BCT,
            bắt buộc đối với cơ sở sản xuất tiêu thụ từ 1.000 TOE/năm trở lên
            và công trình thương mại tiêu thụ từ 500 TOE/năm trở lên, định kỳ
            tối thiểu 3 năm/lần.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3 mt-8">
            {NOI_DUNG_KIEM_TOAN.map((nd, i) => (
              <div key={nd} className="border border-border rounded-xl p-4 bg-surface">
                <p className="font-display text-[18px] text-jade">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="text-[12px] text-text-primary mt-2 leading-relaxed">
                  {nd}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto px-5 pb-20">
          <div className="bg-ink rounded-2xl px-8 py-12 md:px-14 text-center">
            <h2 className="font-display text-[24px] text-paper-light">
              Sẵn sàng bắt đầu hành trình ESG?
            </h2>
            <p className="text-[14px] text-paper mt-2 opacity-90">
              Để lại thông tin, đội ngũ esg.id.vn sẽ liên hệ tư vấn trong 24 giờ.
            </p>
            <Link
              href="/lien-he"
              className="inline-block mt-6 bg-jade text-ink px-6 py-3 rounded-md text-[14px] font-medium hover:opacity-90 transition-opacity"
            >
              Liên hệ ngay
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
