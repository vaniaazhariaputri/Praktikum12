module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define("Komik", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        Judul: {
            type: DataTypes.STRING,
            allowNull: false
        },
        sinopsis: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        tahun_terbit: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        gambar: {
            type: DataTypes.STRING,
            allowNull: false
        },
        penulis_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tabelName: "Komik",
        timetamps: true
    });
    Komik.associate = (models) => {
        Komik.belongsTo(models.Penulis, {
            foreignKey: "penulis_id",
            otherKey: "genre_id",
            as: "genre"
        });
    };
    return Komik;
};