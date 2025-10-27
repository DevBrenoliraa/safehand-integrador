import { funcModel } from "./funcModel";

export const listarFuncionarios = async (req, res, next) => {
    try {
        const funcionarios = await funcModel.findAll({
            attributes: ['id', 'nome', 'data_nascimento', 'email', 'funcao'],
            order: [['id', 'ASC']]
        });

        res.status(200).json(funcionarios);
    } catch (erro) {
        next(erro);
    }
};

export const criarFuncionario = async (req, res, next) => {
    const { nome, data_nascimento, email, funcao } = req.body;

    try {
        if (!nome || !data_nascimento || !email || !funcao) {
            throw new Error("Todos os campos são obrigatórios");
        }

        const novoFuncionario = await funcModel.create({
            nome,
            data_nascimento,
            email,
            funcao
        });

        res.status(201).json({
            message: "Funcionário criado com sucesso",
            funcionario: novoFuncionario
        });
    } catch (erro) {
        next(erro);
    }
};
