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

  if (command === "echo" || command.startsWith("echo ")) {
    console.log(command.slice(5));
  } else if (command === "") {
  } else {
    console.log(`${command}: command not found`);
  }

  rl.prompt();
}
