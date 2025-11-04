import * as readline from "readline";
import { Message } from "./Message";
import { SimpleMessage } from "./Message";
import { TimestampDecorator } from "./decorators/TimestampDecorator";
import { UppercaseDecorator } from "./decorators/UppercaseDecorator";
import { PriorityDecorator } from "./decorators/PriorityDecorator";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function processMessage() {
  const input = await question("");
  const trimmedInput = input.trim();

  if (trimmedInput.toLowerCase() === "sair") {
    rl.close();
    return false;
  }

  const match = trimmedInput.match(/^enviar\s+"(.+)"$/);
  if (!match) {
    console.log('Comando inválido. Use: enviar "mensagem"');
    return true;
  }

  const messageText = match[1];
  let message: Message = new SimpleMessage(messageText);

  const addTimestamp = await question("Aplicar timestamp? (s/n) ");
  if (addTimestamp.toLowerCase() === "s") {
    message = new TimestampDecorator(message);
  }

  const transformUppercase = await question(
    "Transformar em maiúsculas? (s/n) "
  );
  if (transformUppercase.toLowerCase() === "s") {
    message = new UppercaseDecorator(message);
  }

  const addPriority = await question("Adicionar prioridade? (s/n) ");
  if (addPriority.toLowerCase() === "s") {
    message = new PriorityDecorator(message);
  }

  console.log(`Mensagem final: ${message.getContent()}`);
  return true;
}

async function main() {
  let running = true;
  while (running) {
    running = await processMessage();
  }
}

main();
