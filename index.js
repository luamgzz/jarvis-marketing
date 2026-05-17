const require('dotenv').config();
const readline = require("readline");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function perguntar(texto) {
  return new Promise((resolve) => rl.question(texto, resolve));
}

const historico = [];

async function jarvis() {
  console.log("\n🤖 Jarvis Marketing iniciado. Digite 'sair' para encerrar.\n");

  while (true) {
    const entrada = await perguntar("Você: ");

    if (entrada.toLowerCase() === "sair") {
      console.log("Jarvis encerrado.");
      rl.close();
      break;
    }

    historico.push({ role: "user", content: entrada });

    const resposta = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      system:
        "Você é o Jarvis, um agente de marketing inteligente. Você ajuda a criar conteúdo para Instagram, carrosséis, copies e campanhas. Sempre pergunte detalhes antes de executar qualquer tarefa. Responda sempre em português do Brasil.",
      messages: historico,
    });

    const textoResposta = resposta.content[0].text;
    historico.push({ role: "assistant", content: textoResposta });

    console.log("\nJarvis: " + textoResposta + "\n");
  }
}

jarvis();