
const pool = require('../config/database');

const ProdutoRepository = {

  findAll: async () => {
    const { rows } = await pool.query('SELECT * FROM produtos ORDER BY id ASC');
    return rows;
  },

  findById: async (id) => {
    const { rows } = await pool.query('SELECT * FROM produtos WHERE id = $1', [id]);
    return rows[0] || null;
  },

  findByName: async (nome) => {
    const { rows } = await pool.query(
      'SELECT * FROM produtos WHERE LOWER(nome) LIKE LOWER($1) ORDER BY id ASC',
      [`%${nome}%`]
    );
    return rows;
  },

  count: async () => {
    const { rows } = await pool.query('SELECT COUNT(*) AS total FROM produtos');
    return parseInt(rows[0].total, 10);
  },

  create: async ({ nome, descricao, preco, categoria, estoque }) => {
    const sql = `
      INSERT INTO produtos (nome, descricao, preco, categoria, estoque)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const { rows } = await pool.query(sql, [nome, descricao, preco, categoria, estoque ?? 0]);
    return rows[0];
  },

  update: async (id, { nome, descricao, preco, categoria, estoque }) => {
    const sql = `
      UPDATE produtos
      SET nome = $1, descricao = $2, preco = $3, categoria = $4, estoque = $5, atualizado_em = NOW()
      WHERE id = $6
      RETURNING *
    `;
    const { rows } = await pool.query(sql, [nome, descricao, preco, categoria, estoque, id]);
    return rows[0] || null;
  },

  delete: async (id) => {
    const { rows } = await pool.query('DELETE FROM produtos WHERE id = $1 RETURNING *', [id]);
    return rows[0] || null;
  }

};

module.exports = ProdutoRepository;
