const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.status(200).send('<h1>Hola Mundo - Practica Final DevOps</h1>');
});

module.exports = app;