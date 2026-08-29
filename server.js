const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

const connectRoutes = require('./routes/connectRoutes');

app.use('/api', connectRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});