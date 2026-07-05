import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DanhSachChuyenGia from "@/components/DanhSachChuyenGia";
import { CHUYEN_GIA_MAU } from "@/lib/mock-data";

export const metadata = {
  title: "Danh sách chuyên gia ESG — esg.id.vn",
  description:
    "Tìm chuyên gia ESG phù hợp theo lĩnh vực, khu vực và kinh nghiệm.",
};

export default function TrangChuyenGia() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 pt-14 pb-4">
          <h1 className="font-display text-[30px] text-ink">
            Danh sách chuyên gia ESG
          </h1>
          <p className="text-[15px] text-text-secondary mt-2 max-w-xl">
            Lọc theo lĩnh vực, khu vực hoặc tìm kiếm theo tên và chuyên môn.
          </p>
        </section>
        <section className="max-w-6xl mx-auto px-5 pb-20 pt-6">
          <DanhSachChuyenGia chuyenGiaList={CHUYEN_GIA_MAU} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
