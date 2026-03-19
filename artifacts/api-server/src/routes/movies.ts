import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { moviesTable, genresTable, movieGenresTable, movieCastTable } from "@workspace/db/schema";
import { eq, ilike, and, inArray } from "drizzle-orm";
import { GetMoviesQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/movies", async (req, res) => {
  try {
    const query = GetMoviesQueryParams.parse(req.query);

    let moviesList = await db.select().from(moviesTable);

    if (query.search) {
      moviesList = moviesList.filter(
        (m) =>
          m.title.toLowerCase().includes(query.search!.toLowerCase()) ||
          (m.originalTitle?.toLowerCase().includes(query.search!.toLowerCase()) ?? false)
      );
    }

    if (query.featured !== undefined) {
      moviesList = moviesList.filter((m) => m.featured === query.featured);
    }

    if (query.trending !== undefined) {
      moviesList = moviesList.filter((m) => m.trending === query.trending);
    }

    const movieIds = moviesList.map((m) => m.id);

    if (movieIds.length === 0) {
      return res.json([]);
    }

    const movieGenreRows = await db
      .select({
        movieId: movieGenresTable.movieId,
        genreName: genresTable.name,
        genreSlug: genresTable.slug,
      })
      .from(movieGenresTable)
      .innerJoin(genresTable, eq(movieGenresTable.genreId, genresTable.id))
      .where(inArray(movieGenresTable.movieId, movieIds));

    const movieCastRows = await db
      .select()
      .from(movieCastTable)
      .where(inArray(movieCastTable.movieId, movieIds))
      .orderBy(movieCastTable.order);

    const genreMap: Record<number, string[]> = {};
    const genreSlugMap: Record<number, string[]> = {};
    for (const row of movieGenreRows) {
      if (!genreMap[row.movieId]) genreMap[row.movieId] = [];
      if (!genreSlugMap[row.movieId]) genreSlugMap[row.movieId] = [];
      genreMap[row.movieId].push(row.genreName);
      genreSlugMap[row.movieId].push(row.genreSlug);
    }

    const castMap: Record<number, string[]> = {};
    for (const row of movieCastRows) {
      if (!castMap[row.movieId]) castMap[row.movieId] = [];
      castMap[row.movieId].push(row.name);
    }

    let result = moviesList.map((m) => ({
      ...m,
      genres: genreMap[m.id] ?? [],
      cast: castMap[m.id] ?? [],
    }));

    if (query.genre) {
      result = result.filter((m) => {
        const slugs = genreSlugMap[m.id] ?? [];
        return slugs.includes(query.genre!) || m.genres.some((g) => g.toLowerCase() === query.genre!.toLowerCase());
      });
    }

    if (query.offset) {
      result = result.slice(query.offset);
    }
    if (query.limit) {
      result = result.slice(0, query.limit);
    }

    return res.json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/movies/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid movie ID" });
    }

    const [movie] = await db.select().from(moviesTable).where(eq(moviesTable.id, id));
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    const genreRows = await db
      .select({ name: genresTable.name })
      .from(movieGenresTable)
      .innerJoin(genresTable, eq(movieGenresTable.genreId, genresTable.id))
      .where(eq(movieGenresTable.movieId, id));

    const castRows = await db
      .select()
      .from(movieCastTable)
      .where(eq(movieCastTable.movieId, id))
      .orderBy(movieCastTable.order);

    return res.json({
      ...movie,
      genres: genreRows.map((g) => g.name),
      cast: castRows.map((c) => c.name),
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
