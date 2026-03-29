
const express = require('express');
const router = express.Router();
const ProdutoController = require('../controller/ProdutoController');


router.get('/',               ProdutoController.listarTodos);   
router.get('/contar',         ProdutoController.contar);        
router.get('/nome/:nome',     ProdutoController.buscarPorNome); 
router.get('/:id',            ProdutoController.buscarPorId);   
router.post('/',              ProdutoController.criar);         
router.put('/:id',            ProdutoController.atualizar);     
router.delete('/:id',         ProdutoController.deletar);       

module.exports = router;
