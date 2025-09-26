// Modelo Libro
export default (sequelize, DataTypes) => {
    // Definimos los atributos del libro.
    const Libro = sequelize.define("Libro", {
        // Definimos el objeto al que se va a mapear.
        titulo: {
            type: DataTypes.STRING,
            allowNull: false
        },
        anioPublicacion: DataTypes.INTEGER
    });

    // Asociamos los modelos necesarios al libro.
    Libro.associate = (models) => {
        // Indicamos que un libro pertenece a un autor.
        Libro.belongsTo(models.Autor, {
            foreignKey: 'autorId',
            as: 'autor'
        });

        // Indicamos que un libro pertenece a muchas editoriales.
        Libro.belongsTo(models.Editorial, {
            foreignKey: 'editorialId',
            as: 'editorial'
        });
    }
    // Retornamos el libro.
    return Libro;
}