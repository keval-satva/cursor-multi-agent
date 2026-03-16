import express, { Application } from "express";
import { json, urlencoded } from "express";
import routes from "./routes";

const app: Application = express();

app.use(json());
app.use(urlencoded({ extended: true }));

app.use("/api", routes);

export default app;
