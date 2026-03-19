import { Router, type IRouter } from "express";

const router: IRouter = Router();

// OPhim category list (common genres from ophim1.com)
const GENRES = [
  { id: 1, name: "Hành Động", slug: "hanh-dong" },
  { id: 2, name: "Tình Cảm", slug: "tinh-cam" },
  { id: 3, name: "Hài Hước", slug: "hai-huoc" },
  { id: 4, name: "Cổ Trang", slug: "co-trang" },
  { id: 5, name: "Tâm Lý", slug: "tam-ly" },
  { id: 6, name: "Hình Sự", slug: "hinh-su" },
  { id: 7, name: "Chiến Tranh", slug: "chien-tranh" },
  { id: 8, name: "Thể Thao", slug: "the-thao" },
  { id: 9, name: "Võ Thuật", slug: "vo-thuat" },
  { id: 10, name: "Viễn Tưởng", slug: "vien-tuong" },
  { id: 11, name: "Phiêu Lưu", slug: "phieu-luu" },
  { id: 12, name: "Khoa Học", slug: "khoa-hoc" },
  { id: 13, name: "Kinh Dị", slug: "kinh-di" },
  { id: 14, name: "Âm Nhạc", slug: "am-nhac" },
  { id: 15, name: "Thần Thoại", slug: "than-thoai" },
  { id: 16, name: "Hoạt Hình", slug: "hoat-hinh" },
  { id: 17, name: "Gia Đình", slug: "gia-dinh" },
  { id: 18, name: "Chính Kịch", slug: "chinh-kich" },
  { id: 19, name: "Bí Ẩn", slug: "bi-an" },
  { id: 20, name: "Học Đường", slug: "hoc-duong" },
  { id: 21, name: "Kinh Điển", slug: "kinh-dien" },
  { id: 22, name: "Phim 18+", slug: "phim-18" },
];

router.get("/genres", (_req, res) => {
  return res.json(GENRES);
});

export default router;
