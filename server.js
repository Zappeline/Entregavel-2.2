const express = require('express');
const LinkedList = require('./LinkedList');

const app = express();
app.use(express.json());

const list = new LinkedList();

// Middleware para validar os tipos permitidos
const typeValidator = (req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT' || req.path.includes('/insert')) {
    const { value } = req.body;
    if (value === undefined) {
      return res.status(422).json({ error: "Requisicao mal construida: 'value' ausente." });
    }
    
    const isValidType = 
      typeof value === 'string' || 
      typeof value === 'number' || 
      typeof value === 'boolean' || 
      value === null;

    if (!isValidType) {
      return res.status(422).json({ error: "Requisicao mal construida: Tipos permitidos sao string, number, boolean ou null." });
    }
  }
  next();
};

app.use(typeValidator);

// GET: Não modifica nada
app.get('/list', (req, res) => {
  res.status(200).json(list.toArray());
});

app.get('/list/size', (req, res) => {
  res.status(200).json({ size: list.getSize() });
});

app.get('/list/:index', (req, res) => {
  const index = parseInt(req.params.index);
  const value = list.getAt(index);
  
  if (value === null) {
    return res.status(404).json({ error: "Indice não encontrado." });
  }
  res.status(200).json({ value });
});

// POST: Adiciona algo novo
app.post('/list', (req, res) => {
  const { value } = req.body;
  list.add(value);
  res.status(201).json({ message: "Valor adicionado", value });
});

app.post('/list/insert', (req, res) => {
  const { value, index } = req.body;
  
  if (index === undefined || typeof index !== 'number') {
    return res.status(422).json({ error: "Requisicao mal construida: 'index' invalido." });
  }

  const success = list.insertAt(value, index);
  if (!success) {
    return res.status(409).json({ error: "Quebra de integridade: Indice fora dos limites da lista." });
  }

  res.status(201).json({ message: `Valor inserido no indice ${index}`, value });
});

// DELETE: Remove
app.delete('/list/pop', (req, res) => {
  const removed = list.pop();
  if (removed === null) {
    return res.status(404).json({ error: "Lista já está vazia, nada para remover." });
  }
  res.status(200).json({ message: "Ultimo valor removido", value: removed });
});

app.delete('/list/clear', (req, res) => {
  list.clear();
  res.status(200).json({ message: "Lista limpa com sucesso." });
});

app.delete('/list/:index', (req, res) => {
  const index = parseInt(req.params.index);
  const removed = list.removeAt(index);
  
  if (removed === null) {
    return res.status(404).json({ error: "Indice não encontrado ou lista vazia." });
  }
  res.status(200).json({ message: `Valor removido do indice ${index}`, value: removed });
});

// PATCH: Modifica o estado (Inverter a lista)
app.patch('/list/reverse', (req, res) => {
  list.reverse();
  res.status(200).json({ message: "Lista invertida com sucesso." });
});

// PUT: Sobrescreve
app.put('/list/:index', (req, res) => {
  const index = parseInt(req.params.index);
  const { value } = req.body;

  const success = list.setAt(value, index);
  if (!success) {
    return res.status(404).json({ error: "Indice não encontrado para sobrescrever." });
  }
  
  res.status(200).json({ message: `Valor no indice ${index} sobrescrito.`, newValue: value });
});

// Inicia o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API da Linked List rodando em http://localhost:${PORT}`);
});