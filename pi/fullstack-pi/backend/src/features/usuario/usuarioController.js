import { usuarioModel } from "./usuarioModel.js";
import bcrypt from "bcrypt";
import { createUserToken } from "../../shared/functions/createUserToken.js";

export async function criarUsuario(req, res, next) {
  const { nome, email, senha, tipo, apartamento, bloco, telefone } = req.body;
  try {
    if (!nome || !email || !senha || !tipo || !apartamento || !bloco || !telefone) {
      const err = new Error("Todos os campos são obrigatórios");
      err.statusCode = 400;
      throw err;
    }
    const salt = bcrypt.genSaltSync(12);
    const passwordHash = bcrypt.hashSync(senha, salt);
    const novoUsuario = await usuarioModel.create({ nome, email, senha: passwordHash, tipo, apartamento, bloco, telefone });
    await createUserToken(novoUsuario, req, res);
  } catch (error) {
    next(error);
  }
}

export async function listarUsuarios(req, res, next) {
  try {
    const usuarios = await usuarioModel.findAll();
    if (!usuarios || usuarios.length === 0) {
      const err = new Error("Nenhum usuário cadastrado");
      err.statusCode = 404;
      throw err;
    }
    res.status(200).json(usuarios);
  } catch (error) {
    next(error);
  }
}