import { Router, type IRouter } from "express";

const router: IRouter = Router();

const OPHIM_BASE = "https://ophim1.com";
const IMG_BASE = "https://img.ophim.live/uploads/movies/";

function toImgUrl(url: string): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${IMG_BASE}${url}`;
}

function objectIdToInt(id: string): number {
  // Use first 8 hex chars of MongoDB ObjectId as a stable integer
  return parseInt(id.substring(0, 8), 16);
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
}

function mapListItem(item: any, idx: number) {
  const rating = item.tmdb?.vote_average || item.imdb?.vote_average || 0;
  return {
    id: objectIdToInt(item._id),
    slug: item.slug,
    title: item.name,
    originalTitle: item.origin_name || item.name,
    description: "",
    posterUrl: toImgUrl(item.poster_url),
    backdropUrl: toImgUrl(item.thumb_url),
    trailerUrl: null,
    videoUrl: null,
    releaseYear: item.year || new Date().getFullYear(),
    duration: 0,
    rating: Math.round(rating * 10) / 10,
    genres: [],
    cast: [],
    director: null,
    featured: idx < 5,
    trending: idx < 10,
    views: item.view || 0,
  };
}

function mapMovieDetail(movie: any, episodes: any[]) {
  const rating =
    movie.tmdb?.vote_average || movie.imdb?.vote_average || 0;

  const genres = (movie.category || []).map((c: any) => c.name);
  const cast = movie.actor || [];
  const director = (movie.director || []).filter(Boolean).join(", ") || null;

  // Get first available video link
  let videoUrl: string | null = null;
  let trailerUrl: string | null = movie.trailer_url || null;

  for (const server of episodes || []) {
    for (const ep of server.server_data || []) {
      if (ep.link_m3u8) {
        videoUrl = ep.link_m3u8;
        break;
      } else if (ep.link_embed) {
        videoUrl = ep.link_embed;
        break;
      }
    }
    if (videoUrl) break;
  }

  // Parse duration from "49 phút/tập" or "120 phút"
  let duration = 0;
  if (movie.time) {
    const match = movie.time.match(/(\d+)/);
    if (match) duration = parseInt(match[1]);
  }

  return {
    id: objectIdToInt(movie._id),
    slug: movie.slug,
    title: movie.name,
    originalTitle: movie.origin_name || movie.name,
    description: stripHtml(movie.content || ""),
    posterUrl: toImgUrl(movie.poster_url),
    backdropUrl: toImgUrl(movie.thumb_url),
    trailerUrl,
    videoUrl,
    releaseYear: movie.year || new Date().getFullYear(),
    duration,
    rating: Math.round(rating * 10) / 10,
    genres,
    cast,
    director,
    featured: false,
    trending: false,
    views: movie.view || 0,
    quality: movie.quality || null,
    lang: movie.lang || null,
    episodeCurrent: movie.episode_current || null,
    episodeTotal: movie.episode_total || null,
  };
}

async function fetchOphim(path: string) {
  const res = await fetch(`${OPHIM_BASE}${path}`);
  if (!res.ok) throw new Error(`OPhim API error: ${res.status}`);
  return res.json();
}

router.get("/movies", async (req, res) => {
  try {
    const { genre, search, featured, trending, limit, offset } = req.query as Record<string, string>;

    let movies: any[] = [];

    if (search) {
      const data = await fetchOphim(`/v1/api/tim-kiem?keyword=${encodeURIComponent(search)}&limit=24`);
      const rawItems = data?.data?.items || [];
      movies = rawItems.map((item: any, idx: number) => mapListItem(item, idx));
    } else if (genre) {
      // Try by genre slug first; OPhim uses slug-based genre filtering
      const data = await fetchOphim(`/v1/api/danh-sach?type_list=${genre}&page=1`);
      const rawItems = data?.data?.items || data?.items || [];
      movies = rawItems.map((item: any, idx: number) => mapListItem(item, idx));
      // Fallback to new movies if empty
      if (movies.length === 0) {
        const fallback = await fetchOphim(`/danh-sach/phim-moi-cap-nhat?page=1`);
        movies = (fallback?.items || []).map((item: any, idx: number) => mapListItem(item, idx));
      }
    } else {
      const data = await fetchOphim(`/danh-sach/phim-moi-cap-nhat?page=1`);
      movies = (data?.items || []).map((item: any, idx: number) => mapListItem(item, idx));
    }

    let result = movies;
    if (featured === "true") result = result.filter((m) => m.featured);
    if (trending === "true") result = result.filter((m) => m.trending);

    const offsetNum = parseInt(offset || "0") || 0;
    const limitNum = parseInt(limit || "24") || 24;
    result = result.slice(offsetNum, offsetNum + limitNum);

    return res.json(result);
  } catch (err) {
    console.error("Movies API error:", err);
    return res.status(500).json({ error: "Failed to fetch movies" });
  }
});

// Route by slug (used by detail/watch pages)
router.get("/movies/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const data = await fetchOphim(`/phim/${slug}`);
    if (!data?.movie) {
      return res.status(404).json({ error: "Movie not found" });
    }
    const movie = mapMovieDetail(data.movie, data.episodes || []);
    return res.json(movie);
  } catch (err) {
    console.error("Movie detail error:", err);
    return res.status(500).json({ error: "Failed to fetch movie" });
  }
});

export default router;
