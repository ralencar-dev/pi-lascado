import { DataTypes } from "sequelize";
import { conn } from "../../config/sequelize.js";

const entregasModel = conn .define('entregas', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  codigoEntrega: {
    type: DataTypes.STRING,
    allowNull: false
  },
  bloco: {
    type: DataTypes.STRING,
    allowNull: false
  },
  transportadora: {
    type: DataTypes.STRING,
    allowNull: false
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'entregas',
  timestamps: true
})

export default entregasModel;