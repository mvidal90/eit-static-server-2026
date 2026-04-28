import express from 'express';

const server = express();
const PORT = 3000;

try {
    const staticsFiles = express.static('public', { extensions: ['html'] });
    
    server.use(staticsFiles);

    server.use("/{*any}", 
        (req, res) => {
            res.status(404).send("Status 404. La página que estás buscando no existe.");
        }
    )
} catch (error) {
    server.use("/{*any}", 
        (req, res) => {
            res.status(500).send("Status 500. Hubo un error con el servidor, por favor intente nuevamente mas tarde.");
        }
    )
}

server.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});