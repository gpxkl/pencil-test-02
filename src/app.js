const express = require('express');
const authRoutes = require('./routes/auth');
const app = express();

app.use(express.json());

app.use('/', authRoutes); // Use auth routes under / prefix

app.get('/', (req, res) => {
  res.status(200).send('Hello, World!');
});

module.exports = app;
