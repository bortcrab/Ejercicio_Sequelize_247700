// Modelo Autor
export default (sequelize, DataTypes) => {
    // Definimos los atributos del autor.
    const Autor = sequelize.define("Autor", {
        // Definimos el objeto al que se va a mapear.
        nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        nacionalidad: DataTypes.STRING,
        biografia: {   // Agregamos el nuevo campo de biografía.
            type: DataTypes.STRING,
            allowNull: true
        }
    });

    // Asociamos los modelos necesarios al autor.
    Autor.associate = (models) => {
        // Indicamos que un autor tiene muchos libros.
        Autor.hasMany(models.Libro, {
            foreignKey: 'autorId',
            as: 'libros'
        })
    }
    // Retornamos el autor.
    return Autor;
}