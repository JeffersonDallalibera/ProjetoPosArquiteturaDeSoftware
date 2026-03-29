
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { criarTabela } = require('./model/Produto');
const produtoRoutes = require('./routes/produtoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());                        
app.use(express.json());                
app.get('/', (req, res) => {
  res.json({
    api: 'Produtos API',
    versao: '1.0.0',
    status: 'online',
    endpoints: {
      listarTodos:   'GET    /produtos',
      contar:        'GET    /produtos/contar',
      buscarPorNome: 'GET    /produtos/nome/:nome',
      buscarPorId:   'GET    /produtos/:id',
      criar:         'POST   /produtos',
      atualizar:     'PUT    /produtos/:id',
      deletar:       'DELETE /produtos/:id'
    }
  });
});

app.use('/produtos', produtoRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});


const iniciar = async () => {
  await criarTabela(); 
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Documentação dos endpoints disponível em GET /`);
  });
};

iniciar();
