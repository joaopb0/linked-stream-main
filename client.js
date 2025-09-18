// client.js
import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/",
  method: "GET",
};

const req = http.request(options, (res) => {
  console.log("Conectado ao servidor.");
  /* 4) Crie uma lista encadeada vazia aqui */
  const receivedList = new LinkedList();

  res.on("data", (chunk) => {
    /* 5) Utilize o método add para guardar cada chunk na lista encadeada */
    const data = chunk.toString();
    receivedList.add(data);
    console.log(`Dado recebido: ${data}\n`);
  });

  res.on("end", () => {
    console.log("\n--- OPERAÇÕES NA LISTA ENCADEADA ---");

    /* 10) Utilize o método getAt para mostrar o que existe nos índices 3 e 20 */
    console.log(`\nElemento no índice 3: ${receivedList.getAt(3)}`);
    console.log(`Elemento no índice 20: ${receivedList.getAt(20)}`);

    /* 11) Utilize o método getSize para mostrar o tamanho da lista encadeada */
    console.log(`\nTamanho da lista: ${receivedList.getSize()}`);

    /* 12) Utilize o método search para mostrar o primeiro índice da cor "verde" */
    console.log(`\nPrimeiro índice da cor "verde": ${receivedList.search("verde")}`);

    /* 13) Utilize o método search para mostrar o último índice da cor "verde" */
    console.log(`Último índice da cor "verde": ${receivedList.searchLast("verde")}`);

    /* 14) Utilize o método removeAt para remover o elemento de índice 2 */
    console.log(`\nRemovendo o elemento de índice 2: ${receivedList.removeAt(2)}`);

    /* 15) Utilize o método pop para remove o último elemento mostre o que foi removido */
    console.log(`Removendo o último elemento com pop: ${receivedList.pop()}`);

    /* 16) Utilize o método toArray para mostrar a lista encadeada como um vetor */
    console.log("\nLista final em formato de vetor:", receivedList.toArray());

    console.log("\nComunicação encerrada.");
  });
});

req.on("error", (e) => {
  console.error(`Problema com a requisição: ${e.message}`);
});

req.end();
