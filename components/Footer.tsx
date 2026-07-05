import Link from "next/link";
import Logo from "./Logo";
import { THONG_TIN_LIEN_HE } from "@/lib/contact-info";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-paper mt-24">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div>
            <Logo />
            <p className="text-[14px] text-text-secondary mt-3 max-w-xs leading-relaxed">
              Mạng lưới chuyên gia ESG được xác minh tại Việt Nam.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 md:gap-16">
            <div>
              <p className="text-[13px] font-medium text-ink mb-3">Điều hướng</p>
              <ul className="space-y-2">
                <li>
                  <Link href="/chuyen-gia" className="text-[14px] text-text-secondary hover:text-ink">
                    Tìm chuyên gia
                  </Link>
                </li>
                <li>
                  <Link href="/dich-vu-chung-nhan" className="text-[14px] text-text-secondary hover:text-ink">
                    Dịch vụ chứng nhận ESG
                  </Link>
                </li>
                <li>
                  <Link href="/lien-he" className="text-[14px] text-text-secondary hover:text-ink">
                    Liên hệ
                  </Link>
                </li>
              </ul>
            </div>

            <div className="max-w-xs">
              <p className="text-[13px] font-medium text-ink mb-3">Liên hệ</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={`tel:${THONG_TIN_LIEN_HE.dien_thoai_href}`}
                    className="text-[14px] text-text-secondary hover:text-ink"
                  >
                    {THONG_TIN_LIEN_HE.dien_thoai}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${THONG_TIN_LIEN_HE.email}`}
                    className="text-[14px] text-text-secondary hover:text-ink"
                  >
                    {THONG_TIN_LIEN_HE.email}
                  </a>
                </li>
                <li className="text-[13px] text-text-muted leading-relaxed pt-1">
                  {THONG_TIN_LIEN_HE.dia_chi_tru_so.diachi}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-10 pt-6">
          <p className="text-[13px] text-text-muted">
            © {new Date().getFullYear()} esg.id.vn. Bảo lưu mọi quyền.
          </p>
        </div>
      </div>
    </footer>
  );
}
