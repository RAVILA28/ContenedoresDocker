const express = require('express');
const connectDB = require('./db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 3000;

connectDB();

// parseo JSON
app.use(express.json());

// servir la carpeta pública
app.use(express.static('public'));

// rutas de la API
app.use('/api/tareas', taskRoutes);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(PORT, () => {
  console.log(`listening on port ${PORT}!`);
});

