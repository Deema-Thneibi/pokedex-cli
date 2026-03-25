import { createState } from "./state";
import { catchCommand } from "./commands/catch";

const state = createState();

state.commands["catch"] = {
  name: "catch",
  description: "Catch a Pokemon",
  callback: async (state, args) => {
    await catchCommand(state, args[0] || "");
  },
};

state.commands["exit"] = {
  name: "exit",
  description: "Exit the REPL",
  callback: async (state) => {
    console.log("Goodbye!");
    state.rl.close();
  },
};

const rl = state.rl;
rl.setPrompt("Pokedex > ");
rl.prompt();

rl.on("line", async (line: string) => {
  const [commandName, ...args] = line.trim().split(" ");
  if (!commandName) return rl.prompt();

  const command = state.commands[commandName];
  if (command) {
    await command.callback(state, args);
  } else {
    console.log(`Unknown command: ${commandName}`);
  }
  rl.prompt();
});
