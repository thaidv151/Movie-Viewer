import { useParams, Link } from "wouter";
import { useGetMovie } from "@workspace/api-client-react";
import { Play, Star, Clock, Calendar, ChevronLeft, Share2, Heart } from "lucide-react";
import { formatDuration } from "@/lib/utils";
import { motion } from "framer-motion";

export default function MovieDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: movie, isLoading, isError } = useGetMovie(slug || "");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError || !movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-white px-4 text-center">
        <h1 className="text-6xl font-display font-black text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Không tìm thấy thông tin phim.</p>
        <Link href="/" className="px-6 py-3 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors">
          Về Trang Chủ
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background"
    >
      {/* Dynamic Header/Backdrop */}
      <div className="relative w-full h-[60vh] min-h-[400px] md:h-[70vh]">
        <img
          src={movie.backdropUrl || `${import.meta.env.BASE_URL}images/hero-fallback.png`}
          alt={movie.title}
          className="w-full h-full object-cover opacity-40"
          onError={(e) => { e.currentTarget.src = `${import.meta.env.BASE_URL}images/hero-fallback.png`; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-24 left-4 md:left-8 z-20">
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-white/80 hover:text-white hover:bg-black/60 transition-all border border-white/10">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-medium">Quay lại</span>
          </Link>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 -mt-32 md:-mt-64 pb-20">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left: Poster */}
          <div className="w-[200px] md:w-[300px] flex-shrink-0 mx-auto md:mx-0 relative">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative group"
            >
              <img
                src={movie.posterUrl || `${import.meta.env.BASE_URL}images/poster-fallback.png`}
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover"
                onError={(e) => { e.currentTarget.src = `${import.meta.env.BASE_URL}images/poster-fallback.png`; }}
              />
            </motion.div>
            
            <Link 
              href={`/watch/${movie.slug}`}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:bg-primary/90 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(229,9,20,0.5)] transition-all duration-300"
            >
              <Play className="w-6 h-6 fill-current" />
              XEM PHIM
            </Link>
          </div>

          {/* Right: Info */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 pt-4 md:pt-32"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-2 leading-tight">
              {movie.title}
            </h1>
            {movie.originalTitle && movie.originalTitle !== movie.title && (
              <h2 className="text-xl text-white/50 font-medium mb-6">{movie.originalTitle}</h2>
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-white/80 font-medium mb-8">
              <div className="flex items-center gap-1.5 text-accent bg-accent/10 px-3 py-1.5 rounded-lg border border-accent/20">
                <Star className="w-5 h-5 fill-accent" />
                <span className="font-bold text-accent">{movie.rating.toFixed(1)}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <Calendar className="w-4 h-4" />
                <span>{movie.releaseYear}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(movie.duration)}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-8">
              {movie.genres?.map(genre => (
                <Link 
                  key={genre} 
                  href={`/search?genre=${genre.toLowerCase()}`}
                  className="px-4 py-1.5 bg-white/5 hover:bg-primary hover:text-white hover:border-primary border border-white/10 rounded-full text-sm font-medium transition-all"
                >
                  {genre}
                </Link>
              ))}
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-primary rounded-full inline-block"></span>
                Nội Dung Phim
              </h3>
              <p className="text-white/70 leading-relaxed text-lg">
                {movie.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
              {movie.director && (
                <div>
                  <h4 className="text-white/50 text-sm font-medium mb-1">Đạo diễn</h4>
                  <p className="text-white font-medium">{movie.director}</p>
                </div>
              )}
              {movie.cast && movie.cast.length > 0 && (
                <div>
                  <h4 className="text-white/50 text-sm font-medium mb-1">Diễn viên</h4>
                  <p className="text-white font-medium">{movie.cast.join(", ")}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-10">
              <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors font-medium">
                <Heart className="w-5 h-5" />
                Yêu Thích
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors font-medium">
                <Share2 className="w-5 h-5" />
                Chia Sẻ
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
