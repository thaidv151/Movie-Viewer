import { useState, useEffect } from "react";
import { useGetMovies, useGetGenres } from "@workspace/api-client-react";
import { MovieCard } from "@/components/movie/MovieCard";
import { Search as SearchIcon, FilterX } from "lucide-react";
import { motion } from "framer-motion";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

export default function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);
  const [selectedGenre, setSelectedGenre] = useState<string | undefined>(undefined);

  const { data: genres } = useGetGenres();
  
  // Search parameters for API
  const searchParams = {
    search: debouncedQuery || undefined,
    genre: selectedGenre,
    limit: 50
  };
  
  const { data: movies, isLoading } = useGetMovies(searchParams);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Search Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-black text-white mb-8">
            Tìm Kiếm Phim
          </h1>
          
          <div className="relative max-w-3xl mb-8">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <SearchIcon className="h-6 w-6 text-white/40" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="block w-full pl-16 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-white text-lg focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none transition-all placeholder:text-white/30"
              placeholder="Nhập tên phim, đạo diễn, diễn viên..."
            />
          </div>

          {/* Genre Filters */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-white/50 text-sm font-medium mb-1">
              <FilterX className="w-4 h-4" /> Lọc theo thể loại
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedGenre(undefined)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedGenre === undefined 
                    ? "bg-primary text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]" 
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                Tất cả
              </button>
              {genres?.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() => setSelectedGenre(genre.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedGenre === genre.slug 
                      ? "bg-primary text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]" 
                      : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-transparent hover:border-white/10"
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div>
          <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
            {isLoading 
              ? "Đang tìm kiếm..." 
              : movies?.length 
                ? `Tìm thấy ${movies.length} kết quả` 
                : "Không tìm thấy kết quả nào"
            }
          </h2>
          
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-secondary/50 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {movies?.map((movie, idx) => (
                <MovieCard key={movie.id} movie={movie} index={idx} />
              ))}
            </div>
          )}

          {!isLoading && movies?.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <SearchIcon className="w-10 h-10 text-white/20" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Không tìm thấy phim</h3>
              <p className="text-white/50 max-w-md">
                Thử thay đổi từ khóa hoặc bộ lọc thể loại để tìm thấy bộ phim bạn mong muốn.
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
