import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MovieCard } from "./MovieCard";
import type { Movie } from "@workspace/api-client-react";

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
  viewAllLink?: string;
}

export function MovieCarousel({ title, movies, viewAllLink }: MovieCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  if (!movies?.length) return null;

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-6 flex items-end justify-between">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-white relative inline-block">
          {title}
          <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-primary rounded-full" />
        </h2>
        {viewAllLink && (
          <a href={viewAllLink} className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            Xem tất cả
          </a>
        )}
      </div>

      <div className="relative group">
        {/* Left Scroll Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 w-16 z-10 flex items-center justify-center bg-gradient-to-r from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
        >
          <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-primary hover:border-primary transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </div>
        </button>

        {/* Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 md:px-8 pb-8 pt-4"
        >
          {movies.map((movie, idx) => (
            <div key={movie.id} className="w-[160px] sm:w-[200px] md:w-[240px] flex-shrink-0 snap-start">
              <MovieCard movie={movie} index={idx} />
            </div>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 w-16 z-10 flex items-center justify-center bg-gradient-to-l from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-primary hover:border-primary transition-colors">
            <ChevronRight className="w-6 h-6" />
          </div>
        </button>
      </div>
    </section>
  );
}
