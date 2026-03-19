import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X, PlaySquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetGenres } from "@workspace/api-client-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { data: genres } = useGetGenres();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Trang Chủ", href: "/" },
    { label: "Tìm Kiếm", href: "/search" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 ease-out py-4 px-4 md:px-8",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg shadow-black/50 border-b border-white/5"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-display font-black text-primary hover:text-primary/90 transition-colors"
          >
            <img 
              src={`${import.meta.env.BASE_URL}images/logo.png`} 
              alt="CineMax Logo" 
              className="w-8 h-8 rounded-full shadow-lg shadow-primary/20"
            />
            <span className="tracking-widest uppercase text-shadow-md">CineMax</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-all hover:text-primary hover:-translate-y-0.5",
                  location === link.href ? "text-primary" : "text-foreground/80"
                )}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Genre Dropdown trigger (simplified for now) */}
            <div className="group relative">
              <span className="text-sm font-medium text-foreground/80 hover:text-primary cursor-pointer transition-colors">
                Thể Loại
              </span>
              <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all translate-y-2 group-hover:translate-y-0 p-2 z-50">
                {genres?.slice(0, 5).map(g => (
                  <Link 
                    key={g.id} 
                    href={`/search?genre=${g.slug}`}
                    className="block px-4 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {g.name}
                  </Link>
                ))}
                <Link 
                  href="/search"
                  className="block px-4 py-2 text-sm text-primary hover:bg-white/5 rounded-lg transition-colors mt-1 border-t border-white/10"
                >
                  Xem Tất Cả...
                </Link>
              </div>
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/search"
            className="p-2 text-foreground/80 hover:text-primary transition-colors hover:bg-white/5 rounded-full"
          >
            <Search className="w-5 h-5" />
          </Link>
          
          <button className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary border border-primary/20 rounded-full font-medium hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all duration-300">
            Đăng Nhập
          </button>

          <button
            className="md:hidden p-2 text-foreground/80"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b border-white/10 shadow-2xl p-4 flex flex-col gap-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "p-3 rounded-xl font-medium",
                location === link.href ? "bg-primary/20 text-primary" : "text-foreground/80 hover:bg-white/5"
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button className="w-full mt-2 px-5 py-3 bg-primary text-primary-foreground rounded-xl font-medium">
            Đăng Nhập
          </button>
        </div>
      )}
    </header>
  );
}
