import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-16 pb-8 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-3xl font-display font-black text-primary mb-4 inline-block">
              <span className="tracking-widest uppercase text-shadow-md">CineMax</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Trải nghiệm điện ảnh đỉnh cao ngay tại nhà. Hàng ngàn bộ phim bom tấn, 
              phim chiếu rạp, phim bộ độc quyền với chất lượng tuyệt đỉnh.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Khám Phá</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Trang Chủ</Link></li>
              <li><Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">Phim Mới</Link></li>
              <li><Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">Phim Lẻ</Link></li>
              <li><Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">Phim Bộ</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Hỗ Trợ</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Tài Khoản</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Trung Tâm Trợ Giúp</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Điều Khoản Sử Dụng</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Chính Sách Bảo Mật</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CineMax. All rights reserved.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors cursor-pointer">
              <span className="font-bold">f</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors cursor-pointer">
              <span className="font-bold">x</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors cursor-pointer">
              <span className="font-bold">in</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
