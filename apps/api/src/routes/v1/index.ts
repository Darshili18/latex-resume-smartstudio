import { Router } from "express";
import healthRouter from "./health.routes";
import userRouter from "./user.routes";

const v1Router = Router();

v1Router.use("/", healthRouter);
v1Router.use("/users", userRouter);

export default v1Router;