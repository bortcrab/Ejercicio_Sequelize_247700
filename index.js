// Importamos
import { Sequelize, DataTypes } from "sequelize";
import autorModel from './models/Autor.js';
import editorialModel from './models/Editorial.js';
import libroModel from './models/Libro.js';

// Conectamos con la base de datos.
const sequelize = new Sequelize("biblioteca", "root", "itson", {
    host: 'localhost',
    dialect: 'mysql'
});

// Inicializamos los modelos.
const Autor = autorModel(sequelize, DataTypes);
const Editorial = editorialModel(sequelize, DataTypes);
const Libro = libroModel(sequelize, DataTypes);

// Asociamos las relaciones entre los modelos.
Autor.associate({ Libro });
Editorial.associate({ Libro });
Libro.associate({ Autor, Editorial });

// Función principal.
async function main() {
    // Crea las tablas desde cero.
    //await sequelize.sync({ force: true });
    // Crea las tablas sin borrarlas previamente.
    await sequelize.sync({ alter: true });

    // Creamos un autor.
    const autor1 = await Autor.create({
        nombre: 'Juan Rulfo',
        nacionalidad: 'Mexicano'
    });

    // Creamos un autor.
    const autor2 = await Autor.create({
        nombre: 'Sylvia Plath',
        nacionalidad: 'Estadounidense'
    });

    // Creamos un autor.
    const autor3 = await Autor.create({
        nombre: 'Jean-Paul Sartre',
        nacionalidad: 'Francés'
    });

    // Creamos una editorial.
    const editorial = await Editorial.create({
        nombre: 'Ediciones México',
        pais: 'México'
    });

    // Creamos un libro.
    // CREATE
    const libro = await Libro.create({
        titulo: 'La Náusea',
        anioPublicacion: '1938',
        autorId: autor3.id, // Lo relacionamos con un autor.
        editorialId: editorial.id // Lo relacionamos con una editorial.
    });
    console.log("Libro creado: ", libro.toJSON());

    // Consultamos todos los libros y también mostramos los datos
    // del autor y la editorial.
    // READ
    const libros = await Libro.findAll({
        include: ["autor", "editorial"]
    });
    console.log("Listado de libros: ", JSON.stringify(libros, null, 2));

    // Actualizamos el nombre del libro.
    // UPDATE
    await libro.update({ titulo: "Otro nombre" });
    console.log('Libro actualizado.');

    // DELETE
    await libro.destroy();
    console.log('Libro eliminado.');
}

main().catch((err) => { console.error("Error en la ejecución: ", err); })