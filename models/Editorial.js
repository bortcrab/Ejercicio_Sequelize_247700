// Modelo Editorial
export default (sequelize, DataTypes) => {
    // Definimos los atributos de la editorial.
    const Editorial = sequelize.define("Editorial", {
        // Definimos el objeto al que se va a mapear.
        nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        pais: DataTypes.STRING
    });

    // Asociamos los modelos necesarios a la editorial.
    Editorial.associate = (models) => {
        // Indicamos que una editorial tiene muchos libros.
        Editorial.hasMany(models.Libro, {
            foreignKey: 'editorialId',
            as: 'libros'
        })
    }
    // Retornamos la editorial.
    return Editorial;
}