import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import api from "./api/index.js";
import * as middlewares from "./middlewares.js";

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use("/api/v1", api);
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

//Parse incoming JSON request bodies
app.use(express.json());

//Register the API routes
app.use("/api/v1", api);

//Handle requests to routes that do not exits.
app.use(middlewares.notFound);

//Handle applications errors
app.use(middlewares.errorHandler);

export default app;
