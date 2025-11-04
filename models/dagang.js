const { daysToWeeks } = require("date-fns")

module.exports = (sequelize, DataTypes) => {
    const dagang = sequelize.define('dagang', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            aoutoincrement: true
        },
        bahan: {
            type: DataTypes.STRING,
            allowNull: false
        },
        warna: {
            type: DataTypes.STRING,
            allowNull: false
        },
        tekstur: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: 'dagang',
        freezeTableName: true,
        timestamps: true
    });
    return dagang;
};
