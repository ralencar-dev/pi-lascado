import express from "express";
import { conn } from "./config/sequelize.js";

const app = express();
app.use(express.json());

async function startServer() {
  try {
    // Sincroniza os models com o banco
    await conn.sync();

    // Verifica estrutura da tabela usuarios
    const [results] = await conn.query("PRAGMA table_info(usuarios);");
    console.log("Estrutura da tabela usuarios:");
    console.table(results);

     const [entregas] = await conn.query("PRAGMA table_info(entregas);");
    console.log("Estrutura da tabela entregas:");
    console.table(entregas);

    // Inicia o servidor
    app.listen(3333, () => {
      console.log("Servidor rodando na porta 3333");
    });
  } catch (error) {
    console.error("Erro ao iniciar servidor:", error);
  }
}

startServer();