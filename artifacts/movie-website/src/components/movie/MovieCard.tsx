import { Link } from "wouter";
import { Star, PlayCircle } from "lucide-react";
import type { Movie } from "@workspace/api-client-react";
import { motion } from "framer-motion";

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

export function MovieCard({ movie, index = 0 }: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex-shrink-0 w-full"
    >
      <Link href={`/movies/${movie.slug}`} className="block relative w-full aspect-[2/3] rounded-2xl overflow-hidden bg-secondary">
        {/* Poster Image */}
        <img
          src={movie.posterUrl || `${import.meta.env.BASE_URL}images/poster-fallback.png`}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = `${import.meta.env.BASE_URL}images/poster-fallback.png`;
          }}
        />
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Hover Action Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-[0_0_30px_rgba(229,9,20,0.6)] backdrop-blur-md">
            <PlayCircle className="w-8 h-8 ml-1" />
          </div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <div className="px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10 flex items-center gap-1.5 shadow-lg">
            <Star className="w-3.5 h-3.5 text-accent fill-accent" />
            <span className="text-xs font-bold text-white">{movie.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Info overlay (bottom) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-bold text-lg leading-tight line-clamp-2 mb-1 text-shadow-sm group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-white/70 font-medium">
            <span>{movie.releaseYear}</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span className="truncate">{movie.genres?.[0] || 'Phim'}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
