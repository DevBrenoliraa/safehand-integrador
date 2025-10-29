import { epiModel } from "./epiModel.js";

export const listarEpis = async (req, res, next) => {
    try {
        const epis = await epiModel.findAll({
            attributes: ['id', 'nome', 'validade', 'lote', 'quantidade', 'data_chegada'],
            order: [['id', 'ASC']]
        });

        res.status(200).json(epis);
    } catch (erro) {
        next(erro);
    }
};

export const criarEpi = async (req, res, next) => {
    const { nome, validade, lote, quantidade, data_chegada } = req.body;

    try {
        if (!nome || !validade || !lote || !quantidade || !data_chegada) {
            throw new Error("Todos os campos são obrigatórios");
        }

        const novoEpi = await epiModel.create({
            nome,
            validade,
            lote,
            quantidade,
            data_chegada
        });

        res.status(201).json({
            message: "Epi criado com sucesso",
            epi: novoEpi
        });
    } catch (erro) {
        next(erro);
    }
};

// id = params, {obj} = body
export const atualizarEpi = async (req, res, next) => {
    const { id } = req.params; // req.params = {id: 1}
    const { nome, validade, lote, quantidade, data_chegada } = req.body;

    try {
        if (!id) {
            const err = new Error("Id é obrigatório");
            err.statusCode = 400;
            throw err;
        }

        // buscar o EPI com o ID
        const epi = await epiModel.findByPk(id, {
            attributes: ['id', 'nome', 'validade', 'lote', 'quantidade', 'data_chegada'],
        });

        //atualizar EPI = obj{chave:valor}
        if (nome !== undefined) {
            epi.nome = nome;
        }

        if (validade !== undefined) {
            epi.validade = validade;
        }

        if (lote !== undefined) {
            epi.lote = lote;
        }

        if (quantidade !== undefined) {
            epi.quantidade = quantidade;
        }

        if (data_chegada !== undefined) {
            epi.data_chegada = data_chegada;
        }

        //salvar epi
        await epi.save();

        res.status(200).json({
            message: "Epi atualizado com sucesso",
            epi: epi
        });
         
    } catch (erro) {
        next(erro);
    }
}

export const deletarEpi = async (req, res, next) => {
    const { id } = req.params;

    try {
        if (!id) {
            const err = new Error("Id é obrigatório");
            err.statusCode = 400;
            throw err;
        }

        // destroy, se for v = 1, se for f = 0
        const epideletado = await epiModel.destroy({ where: { id } });

        if (epideletado === 0) {
            const err = new Error("Epi não encontrado");
            err.statusCode = 404;
            throw err;
        }

        res.status(204).send();

    } catch (erro) {
        next(erro);
    }
}