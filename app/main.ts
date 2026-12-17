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

  switch (true) {
    case command.startsWith("echo "):
      console.log(command.slice(5));
      break;

    case command === "":
      break;

    default:
      console.log(`${command}: command not found`);
  }

  rl.prompt();
}
