const pool = require('../config/database');

const criarTabela = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS produtos (
      id        SERIAL PRIMARY KEY,
      nome      VARCHAR(150) NOT NULL,
      descricao TEXT,
      preco     NUMERIC(10, 2) NOT NULL,
      categoria VARCHAR(100),
      estoque   INTEGER DEFAULT 0,
      criado_em TIMESTAMP DEFAULT NOW(),
      atualizado_em TIMESTAMP DEFAULT NOW()
    );
  `;
  await pool.query(sql);
};

module.exports = { criarTabela, pool };
