import { Node } from "./node.js";

export class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  add(value) {
    this.size++;
    let nextNode = new Node(value);

    if (this.head === null) {
      this.head = nextNode;
      return;
    }

    let latestNode = this.head;
    while (latestNode.next !== null) {
      latestNode = latestNode.next;
    }
    latestNode.next = nextNode;
  }

  pop() {
    if (this.head === null) {
      return null;
    }

    this.size--;
    if (this.head.next === null) {
      const value = this.head.value;
      this.head = null;
      return value;
    }

    let latestNode = this.head;
    while (latestNode.next.next !== null) {
      latestNode = latestNode.next;
    }

    const value = latestNode.next.value;
    latestNode.next = null;
    return value;
  }

  print() {
    let valuesToPrint = "";
    let latestNode = this.head;
    while (latestNode !== null) {
      const comma = latestNode.next ? ", " : "";
      valuesToPrint += `${latestNode.value}${comma}`;
      latestNode = latestNode.next;
    }
    console.log(valuesToPrint);
  }

  /*
  1) Este método deve retornar o valor de um node pelo índice,
  começando pelo 0. Caso não exista elemento no índice,
  devolva null.
  */
  getAt(index) {
    if (index < 0 || index >= this.size) {
      return null;
    }

    let currentNode = this.head;
    for (let i = 0; i < index; i++) {
      currentNode = currentNode.next;
    }
    return currentNode.value;
  }

  /* 2) Retorna o tamanho da lista encadeada */
  getSize() {
    return this.size;
  }

  /* 3) Este método deve remover um elemento pelo
  índice e retornar o seu valor */
  removeAt(index) {
    if (index < 0 || index >= this.size) {
      return null;
    }

    this.size--;
    if (index === 0) {
      const value = this.head.value;
      this.head = this.head.next;
      return value;
    }

    let previousNode = this.head;
    for (let i = 0; i < index - 1; i++) {
      previousNode = previousNode.next;
    }

    const value = previousNode.next.value;
    previousNode.next = previousNode.next.next;
    return value;
  }

  /* 4) Este método deve procurar um elemento pelo valor e
  retornar o primeiro índice encontrado. Caso o valor
  não exista, retorne -1 */
  search(value) {
    let currentNode = this.head;
    let index = 0;
    while (currentNode !== null) {
      if (currentNode.value == value) {
        return index;
      }
      currentNode = currentNode.next;
      index++;
    }
    return -1;
  }

  /* 5) Este método deve procurar um elemento pelo valor e
  retornar o último índice encontrado. Caso o valor
  não exista, retorne -1 */
  searchLast(value) {
    let currentNode = this.head;
    let index = 0;
    let lastIndex = -1;
    while (currentNode !== null) {
      if (currentNode.value == value) {
        lastIndex = index;
      }
      currentNode = currentNode.next;
      index++;
    }
    return lastIndex;
  }

  /* 6) Este método deve retornar um vetor com
  os valores da lista encadeada */
  toArray() {
    const array = [];
    let currentNode = this.head;
    while (currentNode !== null) {
      array.push(currentNode.value);
      currentNode = currentNode.next;
    }
    return array;
  }
}
