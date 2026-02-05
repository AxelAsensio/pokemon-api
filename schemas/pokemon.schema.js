import { z } from "zod";

export const pokemonSchema = z.object({
  name: z.string().min(1),
  type: z.array(z.string()).min(1),
  hp: z.number().int().min(1),
});

export const partialPokemonSchema = pokemonSchema.partial();
//Validacion