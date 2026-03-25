import { createInterface, Interface } from "readline";

export type Pokemon = {
  name: string;
  base_experience: number;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  pokedex: Record<string, Pokemon>;
};

export class PokeAPI {
  async getPokemonByName(name: string): Promise<Pokemon> {
    // محاكاة API
    return {
      name: name.toLowerCase(),
      base_experience: Math.floor(Math.random() * 200) + 50,
    };
  }
}

export function createState(): State {
  return {
    rl: createInterface({ input: process.stdin, output: process.stdout }),
    commands: {},
    pokeapi: new PokeAPI(),
    pokedex: {},
  };
}
