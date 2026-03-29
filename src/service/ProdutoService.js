
const ProdutoRepository = require('../repository/ProdutoRepository');

const ProdutoService = {

  listarTodos: async () => {
    return await ProdutoRepository.findAll();
  },

  buscarPorId: async (id) => {
    const produto = await ProdutoRepository.findById(id);
    if (!produto) throw { status: 404, message: `Produto com ID ${id} não encontrado.` };
    return produto;
  },

  buscarPorNome: async (nome) => {
    if (!nome || nome.trim() === '') throw { status: 400, message: 'Parâmetro "nome" é obrigatório.' };
    return await ProdutoRepository.findByName(nome.trim());
  },

  contar: async () => {
    const total = await ProdutoRepository.count();
    return { total };
  },

  criar: async (dados) => {
    const { nome, preco } = dados;
    if (!nome || nome.trim() === '') throw { status: 400, message: 'O campo "nome" é obrigatório.' };
    if (preco === undefined || preco === null) throw { status: 400, message: 'O campo "preco" é obrigatório.' };
    if (isNaN(preco) || Number(preco) < 0) throw { status: 400, message: 'O campo "preco" deve ser um número positivo.' };
    return await ProdutoRepository.create(dados);
  },

  atualizar: async (id, dados) => {
  
    await ProdutoService.buscarPorId(id);
    const { nome, preco } = dados;
    if (!nome || nome.trim() === '') throw { status: 400, message: 'O campo "nome" é obrigatório.' };
    if (preco === undefined || isNaN(preco) || Number(preco) < 0) throw { status: 400, message: 'O campo "preco" deve ser um número positivo.' };
    return await ProdutoRepository.update(id, dados);
  },

  
  deletar: async (id) => {
    await ProdutoService.buscarPorId(id); 
    return await ProdutoRepository.delete(id);
  }

};

module.exports = ProdutoService;
