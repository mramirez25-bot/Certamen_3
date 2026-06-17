const express = require('express');
const router = express.Router();

let catalogo = [
    {id: 1, titulo: 'metal gear' , genero: 'accion' , anio: '1995', clasificacion: 'aceptado'},
    {id: 2, titulo: 'resident evil 4' , genero: 'accion' , anio: '2005', clasificacion: ' aceptado'},
    {id: 3, titulo: 'street fighetr' , genero: 'accion' , anio: '1989', clasificacion: 'aceptado'},
    {id: 4, titulo: 'tekken 4' , genero: 'accion' , anio: '2000', clasificacion: 'aceptado'},
    {id: 5, titulo: 'mortal kombat 6' , genero: 'accion' , anio: '2016', clasificacion: 'aceptado'},
];

// GET /usuario -- obtener datos - GetAll
router.get('/', (req, res) => {
    res.json(videojuegos);
});

router.post(
    '/', (req, res) => {

        const {id, titulo, genero, anio} = req.body;
        const nuevoId = users.length > 0 ? users [users.length -1].id + 1 : 1;
        const nuevovideojuegos = {id: titulo, genero, anio, clasificacion};
        //hacemos uso del empujar
        users.push(nuevovideojuegos);

        res.status(201).json(nuevovideojuegos);
        
    }
);

router.get('/:id', (req, res) =>{
    const videojuegos = videojuegos.find(
        v => v.id === parseInt(req.params.id)
    );
    if(!videojuegos){
        return res.status(404).json(
            {error: 'Video juego no encontrado'}
        );
    }
    res.json(videojuegos);
});

// PUT /:id con esta ruta podemos actualizar
router.put('/:id', (req, res) => {
    const videojuegos = videojuegos.find(v => v.id === parseInt(req.params.id));
    if (!user){
        return res.status(404).json({error: 'Video juego no encontrado'});
    }

    const {id, titulo, genero, anio, clasificacion} = req.body;
    //actualizamos solo los campos que llegaron
    if (id !== undefined) videojuegos.id = id;
    if (titulo !== undefined) videojuegos.titulo = titulo;
    if (genero !== undefined) videojuegos.genero = genero;
    if (anio !== undefined) videojuegos.anio = anio;
    if (clasificacion !== undefined) videojuegos.clasificacion = clasificacion;
    res.json(videojuegos);
});

router.delete('/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1){
        return res.status(404).json({error: 'video juego no encontrado'});
    }
    const eliminado = users.splice(index, 1)[0];
    res.json({mensaje: 'Video juego eliminado', usuario: eliminado});
});


module.exports = router;