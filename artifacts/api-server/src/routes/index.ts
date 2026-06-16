import { Router, type IRouter } from "express";
import healthRouter from "./health";
import menuRouter from "./menu";
import specialsRouter from "./specials";
import ordersRouter from "./orders";
import leadsRouter from "./leads";
import feedbackRouter from "./feedback";
import loyaltyRouter from "./loyalty";
import festivalRouter from "./festival";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/menu", menuRouter);
router.use("/specials", specialsRouter);
router.use("/orders", ordersRouter);
router.use("/leads", leadsRouter);
router.use("/feedback", feedbackRouter);
router.use("/loyalty", loyaltyRouter);
router.use("/festival-templates", festivalRouter);
router.use("/admin", adminRouter);

export default router;
