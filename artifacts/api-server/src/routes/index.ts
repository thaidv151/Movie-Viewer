import { Router, type IRouter } from "express";
import healthRouter from "./health";
import moviesRouter from "./movies";
import genresRouter from "./genres";

const router: IRouter = Router();

router.use(healthRouter);
router.use(moviesRouter);
router.use(genresRouter);

export default router;
