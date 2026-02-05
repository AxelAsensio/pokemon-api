import express from "express";
import { pokemonRouter } from "./routes/pokemon.routes.js";
import { corsMiddleware } from "./middlewares/cors.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

export const app = express();

app.disable("x-powered-by");

app.use(express.json());
app.use(corsMiddleware);

app.use("/pokemon", pokemonRouter);

app.use(errorMiddleware);
//Solo configuración de rutas y middleware
