class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  add(value) {
    const node = new Node(value);
    if (this.head === null) {
      this.head = node;
      this.size++; // Correção: Incrementando o tamanho aqui também
      return value;
    }

    let currentNode = this.head;
    while (currentNode.next !== null) {
      currentNode = currentNode.next;
    }

    currentNode.next = node;
    this.size++;
    return value;
  }

  pop() {
    if (this.head === null) return null;

    if (this.head.next === null) {
      const removedValue = this.head.value;
      this.head = null;
      this.size = 0;
      return removedValue;
    }

    let currentNode = this.head;
    while (currentNode.next.next !== null) {
      currentNode = currentNode.next;
    }

    const removedValue = currentNode.next.value;
    currentNode.next = null;
    this.size--;
    return removedValue;
  }

  // --- NOVOS MÉTODOS IMPLEMENTADOS ---

  toArray() {
    const result = [];
    let currentNode = this.head;
    while (currentNode !== null) {
      result.push(currentNode.value);
      currentNode = currentNode.next;
    }
    return result;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size) return null;

    if (index === 0) {
      const removedValue = this.head.value;
      this.head = this.head.next;
      this.size--;
      return removedValue;
    }

    let currentNode = this.head;
    for (let i = 0; i < index - 1; i++) {
      currentNode = currentNode.next;
    }

    const removedValue = currentNode.next.value;
    currentNode.next = currentNode.next.next;
    this.size--;
    return removedValue;
  }

  getSize() {
    return this.size;
  }

  insertAt(value, index) {
    if (index < 0 || index > this.size) return false;

    const node = new Node(value);

    if (index === 0) {
      node.next = this.head;
      this.head = node;
      this.size++;
      return true;
    }

    let currentNode = this.head;
    for (let i = 0; i < index - 1; i++) {
      currentNode = currentNode.next;
    }

    node.next = currentNode.next;
    currentNode.next = node;
    this.size++;
    return true;
  }

  getAt(index) {
    if (index < 0 || index > this.size - 1) return null;

    let currentIndex = 0;
    let currentNode = this.head;

    while (index !== currentIndex) {
      currentNode = currentNode.next;
      currentIndex++;
    }

    return currentNode.value;
  }

  // Método auxiliar para o PUT (Sobrescrever)
  setAt(value, index) {
    if (index < 0 || index >= this.size) return false;
    let currentNode = this.head;
    for (let i = 0; i < index; i++) {
      currentNode = currentNode.next;
    }
    currentNode.value = value;
    return true;
  }

  reverse() {
    let prev = null;
    let current = this.head;
    let next = null;

    while (current !== null) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
  }

  clear() {
    this.head = null;
    this.size = 0;
  }
}

module.exports = LinkedList;