import { Pokemon } from "./state.js";

export class PokeAPI {
  async getPokemonByName(name: string): Promise<Pokemon> {
    // هذه نسخة وهمية للـ API
    return {
      name: name.toLowerCase(),
      base_experience: Math.floor(Math.random() * 200) + 50, // رقم عشوائي من 50 لـ 250
    };
  }
}
