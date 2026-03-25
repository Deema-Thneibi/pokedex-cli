import { State, Pokemon } from "../state";

export async function catchCommand(state: State, pokemonName: string) {
  if (!pokemonName) {
    console.log("Please specify a Pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon: Pokemon = await state.pokeapi.getPokemonByName(pokemonName);

    const baseExp = pokemon.base_experience || 50;
    const catchChance = Math.max(0.1, 1 - baseExp / 300);

    if (Math.random() < catchChance) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName.toLowerCase()] = pokemon;
      console.log(`You now have ${Object.keys(state.pokedex).length} Pokémon in your Pokedex.`);
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch {
    console.log(`Could not find Pokemon named "${pokemonName}".`);
  }
}
