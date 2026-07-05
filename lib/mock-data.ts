import { ChuyenGia } from "./types";

export const CHUYEN_GIA_MAU: ChuyenGia[] = [
  {
    id: "1",
    slug: "nguyen-thao",
    ho_ten: "Nguyễn Thảo",
    chuc_danh: "Chuyên gia môi trường & phát thải carbon",
    linh_vuc: ["E"],
    chuyen_mon: [
      "Kiểm kê khí nhà kính",
      "Báo cáo phát thải carbon",
      "Năng lượng tái tạo",
    ],
    khu_vuc: "TP. Hồ Chí Minh",
    so_nam_kinh_nghiem: 8,
    gioi_thieu:
      "Hơn 8 năm tư vấn cho doanh nghiệp sản xuất và bất động sản trong xây dựng hệ thống kiểm kê khí nhà kính và lộ trình giảm phát thải theo tiêu chuẩn quốc tế. Từng hỗ trợ hơn 20 doanh nghiệp vừa và lớn hoàn thiện báo cáo phát thải phục vụ chứng nhận ESG.",
    bang_cap: ["Thạc sĩ Khoa học Môi trường, Đại học Bách Khoa TP.HCM"],
    chung_chi: ["GHG Protocol Certified", "ISO 14064 Lead Verifier"],
    anh_dai_dien_url: null,
    danh_gia: [
      {
        ten_doanh_nghiep: "Công ty CP Sản xuất Minh Phát",
        noi_dung:
          "Chị Thảo giúp chúng tôi hoàn thiện báo cáo phát thải trong thời gian ngắn, số liệu rõ ràng và dễ trình bày với đối tác quốc tế.",
      },
    ],
    noi_bat: true,
  },
  {
    id: "2",
    slug: "tran-minh-quan",
    ho_ten: "Trần Minh Quân",
    chuc_danh: "Chuyên gia quản trị doanh nghiệp & tuân thủ ESG",
    linh_vuc: ["G", "S"],
    chuyen_mon: [
      "Quản trị rủi ro doanh nghiệp",
      "Chính sách lao động & nhân quyền",
      "Chuỗi cung ứng có trách nhiệm",
    ],
    khu_vuc: "Hà Nội",
    so_nam_kinh_nghiem: 12,
    gioi_thieu:
      "12 năm kinh nghiệm tư vấn quản trị doanh nghiệp cho các tập đoàn đa ngành tại Việt Nam. Chuyên sâu về xây dựng khung quản trị ESG nội bộ, chính sách lao động công bằng và đánh giá rủi ro chuỗi cung ứng trước khi tham gia chứng nhận quốc tế.",
    bang_cap: ["MBA, Đại học Kinh tế Quốc dân"],
    chung_chi: ["Chứng chỉ Quản trị Doanh nghiệp (IFC)", "SA8000 Lead Auditor"],
    anh_dai_dien_url: null,
    danh_gia: [
      {
        ten_doanh_nghiep: "Tập đoàn Dệt may Sông Hồng",
        noi_dung:
          "Anh Quân có cách tiếp cận thực tế, hiểu rõ đặc thù ngành dệt may và giúp chúng tôi xây dựng chính sách lao động đạt chuẩn quốc tế.",
      },
    ],
    noi_bat: true,
  },
];
