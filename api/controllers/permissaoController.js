const PermissaoService = require('../services/permissaoService')

const permissaoService = new PermissaoService()

class PermissaoController {
    static async cadastrar(req, res) {
        const { nome, descricao } = req.body

        try {
            const newPermissao = await permissaoService.cadastrar({ nome, descricao })

            res.status(201).send(newPermissao)
        } catch (error) {
            res.status(400).send({ message: error. message })
        }
    }

    static async buscarTodasPermisoes(req, res) {
        try {
            const permissoes = await permissaoService.buscarTodasPermissoes()
        
            res.status(200).send(permissoes)
        } catch (error) {
            res.status(400).send({ message: error.message })
        }
    }

    static async buscarPermissaoPorId(req, res) {
        const { id } = req.params
        
        try {
            const permissao = await permissaoService.buscarPermissaoPorId(id)
        
            res.status(200).send(permissao)
        } catch (error) {
            res.status(400).send({ message: error.message })            
        }
    }

    static async deletarPermissaoPorId(req, res) {
        const { id } = req.params
        
        try {
            await permissaoService.deletarPermissaoPorId(id)
        
            res.status(200).send('Permissão deletada com sucesso.')
        } catch (error) {
            res.status(400).send({ message: error.message })
        }
    }

    static async editarPermissao(req, res) {
        const { id } = req.params
        const { nome, descricao } = req.body

        try {
            const permissao = await permissaoService.editarPermissao({ id, nome, descricao })
        
            res.status(200).send(permissao)       
        } catch (error) {
            res.status(400).send({ message: error.message })
        }
    }
}

module.exports = PermissaoController