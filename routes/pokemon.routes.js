import { Router } from "express";
import {
  getAllPokemon,
  getPokemonById,
  createPokemon,
  updatePokemon,
} from "../controllers/pokemon.controller.js";

export const pokemonRouter = Router();

pokemonRouter.get("/", getAllPokemon);
pokemonRouter.get("/:id", getPokemonById);
pokemonRouter.post("/", createPokemon);
pokemonRouter.patch("/:id", updatePokemon);
//Rutas limpias