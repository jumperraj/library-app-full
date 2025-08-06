const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
const bookRoutes = require('./routes/books');
const userRoutes = require('./routes/users');
app.use('/books', bookRoutes);
app.use('/users', userRoutes);

module.exports = app;