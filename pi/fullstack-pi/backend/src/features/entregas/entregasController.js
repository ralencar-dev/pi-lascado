import entregasModel from "./entregasModel.js";

export const cadastrarEntrega = async (req, res, next) => {
  const { codigoEntrega, bloco, transportadora, usuarioId } = req.body;
  if (!codigoEntrega || !bloco || !transportadora) {
    return res.status(400).json({ mensagem: "Campos obrigatórios faltando" });
  }
  try {
    const entrega = await entregasModel.create({ codigoEntrega, bloco, transportadora, usuarioId });
    res.status(201).json(entrega);
  } catch (error) {
    next(error);
  }
};

export const listarEntregas = async (req, res, next) => {
  try {
    const usuarioId = req.user.id;
    const entregas = await entregasModel.findAll({ where: { usuarioId } });
    res.status(200).json(entregas);
  } catch (error) {
    next(error);
  }
};