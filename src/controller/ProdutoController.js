const ProdutoService = require('../service/ProdutoService');

const ProdutoController = {

  listarTodos: async (req, res) => {
    try {
      const produtos = await ProdutoService.listarTodos();
      res.status(200).json(produtos);
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  },
  contar: async (req, res) => {
    try {
      const resultado = await ProdutoService.contar();
      res.status(200).json(resultado);
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  },

  buscarPorId: async (req, res) => {
    try {
      const produto = await ProdutoService.buscarPorId(Number(req.params.id));
      res.status(200).json(produto);
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  },

  buscarPorNome: async (req, res) => {
    try {
      const produtos = await ProdutoService.buscarPorNome(req.params.nome);
      res.status(200).json(produtos);
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  },

  criar: async (req, res) => {
    try {
      const produto = await ProdutoService.criar(req.body);
      res.status(201).json(produto);
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  },

  atualizar: async (req, res) => {
    try {
      const produto = await ProdutoService.atualizar(Number(req.params.id), req.body);
      res.status(200).json(produto);
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  },

  deletar: async (req, res) => {
    try {
      const produto = await ProdutoService.deletar(Number(req.params.id));
      res.status(200).json({ mensagem: 'Produto removido com sucesso.', produto });
    } catch (err) {
      res.status(err.status || 500).json({ erro: err.message || 'Erro interno do servidor.' });
    }
  }

};

module.exports = ProdutoController;
