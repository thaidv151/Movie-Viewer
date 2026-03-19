import { useParams, Link } from "wouter";
import { useGetMovie } from "@workspace/api-client-react";
import { ChevronLeft, Info, Settings, Maximize, Play, Pause, Volume2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useRef } from "react";

export default function Watch() {
  const { slug } = useParams<{ slug: string }>();
  const { data: movie, isLoading, isError } = useGetMovie(slug || "");
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError || !movie) {
    return (
      <div className="h-screen w-screen bg-black flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-display font-black text-primary mb-4">Lỗi Phát Video</h1>
        <p className="text-white/60 mb-8">Không thể tải nội dung phim này.</p>
        <Link href={`/movies/${slug}`} className="px-6 py-3 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors">
          Quay lại trang chi tiết
        </Link>
      </div>
    );
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-black"
    >
      {/* Custom Player Wrapper */}
      <div className="relative w-full h-[60vh] md:h-[80vh] lg:h-screen bg-black group">
        
        {/* Mock Video Element - in real app use actual URL */}
        <video 
          ref={videoRef}
          className="w-full h-full object-contain"
          poster={movie.backdropUrl || `${import.meta.env.BASE_URL}images/hero-fallback.png`}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          {/* Providing a generic test video if videoUrl is missing just for visuals */}
          <source src={movie.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} type="video/mp4" />
        </video>

        {/* Overlay UI - fades out when playing and mouse is still (mock behavior via group-hover) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <Link href={`/movies/${movie.slug}`} className="flex items-center gap-2 text-white hover:text-primary transition-colors bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
            <ChevronLeft className="w-6 h-6" />
            <span className="font-medium hidden sm:inline">Quay Lại</span>
          </Link>
          <div className="text-white font-display font-bold text-xl text-shadow-md">
            {movie.title}
          </div>
          <button className="text-white hover:text-primary transition-colors bg-black/40 p-2 rounded-full backdrop-blur-md">
            <Info className="w-6 h-6" />
          </button>
        </div>

        {/* Big Play Button Overlay if paused */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <button 
              onClick={togglePlay}
              className="w-24 h-24 bg-primary/90 text-white rounded-full flex items-center justify-center backdrop-blur-md hover:scale-110 hover:shadow-[0_0_40px_rgba(229,9,20,0.6)] transition-all pointer-events-auto"
            >
              <Play className="w-12 h-12 ml-2 fill-current" />
            </button>
          </div>
        )}

        {/* Bottom Control Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          {/* Progress Bar Mock */}
          <div className="w-full h-1.5 bg-white/20 rounded-full mb-4 cursor-pointer relative">
            <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-primary rounded-full shadow-[0_0_10px_rgba(229,9,20,0.8)]" />
            <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-md" />
          </div>

          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-6">
              <button onClick={togglePlay} className="hover:text-primary transition-colors">
                {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current" />}
              </button>
              <button className="hover:text-primary transition-colors">
                <Volume2 className="w-6 h-6" />
              </button>
              <div className="text-sm font-medium tracking-wider">
                <span className="text-primary">24:12</span> <span className="text-white/40">/ {movie.duration}:00</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="text-sm font-bold hover:text-primary transition-colors">1080p</button>
              <button className="hover:text-primary transition-colors">
                <Settings className="w-6 h-6" />
              </button>
              <button className="hover:text-primary transition-colors">
                <Maximize className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info below player for smaller screens or scroll */}
      <div className="max-w-7xl mx-auto p-6 md:p-12 lg:hidden">
        <h1 className="text-3xl font-display font-bold text-white mb-2">{movie.title}</h1>
        <p className="text-white/60 mb-6">{movie.releaseYear} • {movie.genres?.join(", ")}</p>
        <p className="text-white/80 leading-relaxed">{movie.description}</p>
      </div>
    </motion.div>
  );
}
