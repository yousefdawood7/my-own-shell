import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
  crlfDelay: Infinity,
});

rl.prompt();

for await (const line of rl) {
  const command = line.trim();

  // prettier-ignore
  if (command)
    console.log(`${command}: command not found`);
  rl.prompt();
}
