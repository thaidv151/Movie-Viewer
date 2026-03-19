import { Link } from "wouter";
import { Play, Info, Star } from "lucide-react";
import { useGetMovies } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function HeroSection() {
  const { data: movies, isLoading } = useGetMovies({ featured: true, limit: 5 });
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!movies || movies.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [movies]);

  if (isLoading || !movies?.length) {
    return (
      <div className="relative w-full h-[80vh] min-h-[600px] bg-secondary animate-pulse flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const featured = movies[currentIndex];

  return (
    <div className="relative w-full h-[85vh] min-h-[600px] bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={featured.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={featured.backdropUrl || `${import.meta.env.BASE_URL}images/hero-fallback.png`}
            alt={featured.title}
            className="w-full h-full object-cover opacity-70"
            onError={(e) => {
              e.currentTarget.src = `${import.meta.env.BASE_URL}images/hero-fallback.png`;
            }}
          />
          {/* Complex gradients for cinematic depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${featured.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary text-white text-xs font-black tracking-wider uppercase rounded-md shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                  Phim Nổi Bật
                </span>
                <div className="flex items-center gap-1.5 text-accent">
                  <Star className="w-4 h-4 fill-accent" />
                  <span className="font-bold">{featured.rating.toFixed(1)}</span>
                </div>
                <span className="text-white/60 font-medium text-sm">{featured.releaseYear}</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-tight text-shadow-lg">
                {featured.title}
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 mb-10 line-clamp-3 leading-relaxed text-shadow-sm max-w-xl">
                {featured.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/watch/${featured.slug}`}
                  className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg hover:bg-primary/90 hover:scale-105 hover:shadow-[0_0_30px_rgba(229,9,20,0.5)] transition-all duration-300"
                >
                  <Play className="w-6 h-6 fill-current" />
                  Xem Ngay
                </Link>
                <Link
                  href={`/movies/${featured.slug}`}
                  className="flex items-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-bold text-lg backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <Info className="w-6 h-6" />
                  Chi Tiết
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Carousel Indicators */}
      {movies && movies.length > 1 && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
          {movies.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIndex ? "w-12 bg-primary shadow-[0_0_10px_rgba(229,9,20,0.8)]" : "w-4 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
