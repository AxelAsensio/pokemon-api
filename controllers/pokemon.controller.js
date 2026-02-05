import { PokemonModel } from "../models/pokemon.model.js";
import {
  pokemonSchema,
  partialPokemonSchema,
} from "../schemas/pokemon.schema.js";

export async function getAllPokemon(req, res, next) {
  try {
    const pokemon = await PokemonModel.getAll();
    res.json(pokemon);
  } catch (err) {
    next(err);
  }
}

export async function getPokemonById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const pokemon = await PokemonModel.getById(id);

    if (!pokemon) {
      return res.status(404).json({ error: "Pokémon no encontrado" });
    }

    res.json(pokemon);
  } catch (err) {
    next(err);
  }
}

export async function createPokemon(req, res, next) {
  try {
    const result = pokemonSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json(result.error.format());
    }

    const newPokemon = await PokemonModel.create(result.data);
    res.status(201).json(newPokemon);
  } catch (err) {
    next(err);
  }
}

export async function updatePokemon(req, res, next) {
  try {
    const id = Number(req.params.id);
    const result = partialPokemonSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json(result.error.format());
    }

    const updated = await PokemonModel.update(id, result.data);

    if (!updated) {
      return res.status(404).json({ error: "Pokémon no encontrado" });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
}
//Manejo de todo el http