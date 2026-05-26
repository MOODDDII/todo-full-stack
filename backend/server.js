const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

app.use('/todos', require('./routes/todos'))

const PORT = 3011;

app.listen(PORT, () => {
  console.log('Serber is running on ' + PORT);
});