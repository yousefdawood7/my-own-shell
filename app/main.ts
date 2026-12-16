import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
  crlfDelay: Infinity,
});

rl.prompt();

for await (const line of rl) {
  let command = line.trim();

  if (command === "exit") {
    rl.close();
    break;
  }

  let args = command.split(/\s+/);
  [command, ...args] = args;

  switch (command) {
    case "echo":
      console.log(args.join(" "));
      break;

    case "":
      break;

    default:
      console.log(`${command}: command not found`);
  }

  rl.prompt();
}
