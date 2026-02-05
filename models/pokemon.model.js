import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, "../data/poke.json");

export class PokemonModel {
  static async readData() {
    const data = await readFile(DATA_PATH, "utf-8");
    return JSON.parse(data);
  }

  static async writeData(data) {
    await writeFile(DATA_PATH, JSON.stringify(data, null, 2));
  }

  static async getAll() {
    const data = await this.readData();
    return data.pokemon;
  }

  static async getById(id) {
    const data = await this.readData();
    return data.pokemon.find(p => p.id === id);
  }

  static async create(pokemonData) {
    const data = await this.readData();
    const maxId = Math.max(...data.pokemon.map(p => p.id), 0);

    const newPokemon = {
      id: maxId + 1,
      ...pokemonData,
    };

    data.pokemon.push(newPokemon);
    await this.writeData(data);

    return newPokemon;
  }

  static async update(id, updates) {
    const data = await this.readData();
    const index = data.pokemon.findIndex(p => p.id === id);

    if (index === -1) return null;

    data.pokemon[index] = {
      ...data.pokemon[index],
      ...updates,
    };

    await this.writeData(data);
    return data.pokemon[index];
  }
}
//Manipulacion del json