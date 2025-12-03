import { usuarioModel } from "../../features/usuario/usuarioModel.js";
import { entregasModel } from "../../features/entregas/entregasModel.js";


// Um usuário pode ter várias entregas
usuarioModel.hasMany(entregasModel, { foreignKey: 'usuarioId' })

// Cada entrega pertence a um usuário
entregasModel.belongsTo(usuarioModel, { foreignKey: 'usuarioId' })