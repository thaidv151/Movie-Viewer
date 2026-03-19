import { useGetMovies } from "@workspace/api-client-react";
import { HeroSection } from "@/components/movie/HeroSection";
import { MovieCarousel } from "@/components/movie/MovieCarousel";
import { motion } from "framer-motion";

export default function Home() {
  const { data: trendingMovies, isLoading: isLoadingTrending } = useGetMovies({ trending: true, limit: 12 });
  const { data: actionMovies, isLoading: isLoadingAction } = useGetMovies({ genre: 'action', limit: 12 });
  const { data: recentMovies, isLoading: isLoadingRecent } = useGetMovies({ limit: 12, offset: 0 });

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background pb-20"
    >
      <HeroSection />
      
      <div className="mt-[-60px] relative z-20 space-y-4">
        {isLoadingTrending ? (
          <div className="h-64 animate-pulse bg-secondary/50 mx-4 md:mx-8 rounded-2xl" />
        ) : (
          <MovieCarousel 
            title="Phim Đang Hot" 
            movies={trendingMovies || []} 
            viewAllLink="/search?trending=true"
          />
        )}

        {isLoadingRecent ? (
          <div className="h-64 animate-pulse bg-secondary/50 mx-4 md:mx-8 rounded-2xl" />
        ) : (
          <MovieCarousel 
            title="Mới Cập Nhật" 
            movies={recentMovies || []} 
            viewAllLink="/search"
          />
        )}

        {isLoadingAction ? (
          <div className="h-64 animate-pulse bg-secondary/50 mx-4 md:mx-8 rounded-2xl" />
        ) : (
          <MovieCarousel 
            title="Hành Động Đỉnh Cao" 
            movies={actionMovies || []} 
            viewAllLink="/search?genre=action"
          />
        )}
      </div>
    </motion.div>
  );
}
