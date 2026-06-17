const express = require('express');
const logger = require('./middlewares/logger');
const usersRouter = require('./routes/users');
const marvelRouter = require('./routes/personajes_de_marvel_que_no_salen_en_peliculas_de_marvel');
const app = express();

//middlewares globales
app.use(express.json()); // leer JSON del body
app.use(logger);

//rutas
app.use('/videojuegos', videojuegosRouter);
app.use('/Catalogo', catalogoRouter);

const PORT = 3005;

app.listen(PORT,
    () => {
        console.log('Bienvenido al certamen 3', PORT);
    }
);