import { pgTable, text, serial, integer, real, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const genresTable = pgTable("genres", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
});

export const moviesTable = pgTable("movies", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  originalTitle: text("original_title"),
  description: text("description").notNull(),
  posterUrl: text("poster_url").notNull(),
  backdropUrl: text("backdrop_url").notNull(),
  trailerUrl: text("trailer_url"),
  videoUrl: text("video_url"),
  releaseYear: integer("release_year").notNull(),
  duration: integer("duration").notNull(),
  rating: real("rating").notNull().default(0),
  director: text("director"),
  featured: boolean("featured").notNull().default(false),
  trending: boolean("trending").notNull().default(false),
  views: integer("views").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const movieGenresTable = pgTable("movie_genres", {
  id: serial("id").primaryKey(),
  movieId: integer("movie_id").notNull().references(() => moviesTable.id),
  genreId: integer("genre_id").notNull().references(() => genresTable.id),
});

export const movieCastTable = pgTable("movie_cast", {
  id: serial("id").primaryKey(),
  movieId: integer("movie_id").notNull().references(() => moviesTable.id),
  name: text("name").notNull(),
  order: integer("order").notNull().default(0),
});

export const insertMovieSchema = createInsertSchema(moviesTable).omit({ id: true, createdAt: true });
export type InsertMovie = z.infer<typeof insertMovieSchema>;
export type Movie = typeof moviesTable.$inferSelect;

export const insertGenreSchema = createInsertSchema(genresTable).omit({ id: true });
export type InsertGenre = z.infer<typeof insertGenreSchema>;
export type Genre = typeof genresTable.$inferSelect;
