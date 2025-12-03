import { DataTypes } from "sequelize";
import { conn } from "../../config/sequelize.js";

export const usuarioModel = conn.define(
    "usuarios",
    {
        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        senha: {
            type: DataTypes.STRING,
            allowNull: false
        },
        tipo: {
            type: DataTypes.ENUM("admin", "morador"),
            defaultValue: "morador"
        },
        apartamento: {
            type: DataTypes.STRING,
            allowNull: false
        },
        bloco: {
            type: DataTypes.STRING,
            allowNull: false
        },
        telefone: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        tableName: "usuarios",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
)