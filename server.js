import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

/*
7) Faça com que data seja uma instância de lista encadeada
8) Utilize o método add para adicionar:
"verde", "azul", "amarelo", "branco", "preto", "roxo", "verde", "vermelho"
Precisa ser nesta ordem, exatamente igual!
*/
const data = new LinkedList();
data.add("verde");
data.add("azul");
data.add("amarelo");
data.add("branco");
data.add("preto");
data.add("roxo");
data.add("verde");
data.add("vermelho");

const server = http.createServer(async (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "Transfer-Encoding": "chunked",
  });

  /*
  9) Faça enviar todas as cores para o cliente,
  com uma pausa de 2 segundos por envio
  */
  let currentNode = data.head;
  while (currentNode !== null) {
    res.write(currentNode.value);
    await delay(2);
    currentNode = currentNode.next;
  }

  res.end();
  console.log("Comunicação concluída pelo servidor.");
  server.close();
});

async function delay(seconds) {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

server.listen(3000, () => {
  console.log("Servidor rodando na porta 3000.");
  console.log("Use npm run client para executar em um terminal Javascript");
});
