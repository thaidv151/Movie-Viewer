import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { genresTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.get("/genres", async (_req, res) => {
  try {
    const genres = await db.select().from(genresTable).orderBy(genresTable.name);
    return res.json(genres);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
