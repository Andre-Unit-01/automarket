import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import api from "./api/index.js";
import * as middlewares from "./middlewares.js";

const app = express();

//Log incoming HTTP requests.
app.use(morgan("dev"));

//Add security from the React frontend
app.use(helmet());

//Allow requests from the React frontend.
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
