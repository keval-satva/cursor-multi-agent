import { Router } from "express";
// Import feature routers here, e.g. authRouter
// import authRouter from "./auth";

const router: Router = Router();

// Mount feature routers
// router.use("/auth", authRouter);

// TODO: add notFound and customError middlewares last

export default router;
