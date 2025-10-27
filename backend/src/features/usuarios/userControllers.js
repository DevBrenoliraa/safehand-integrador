import { userModel } from "./userModel";

export const listarUsuarios = async (req, res, next) => {
    try {
        const usuarios = await userModel.findAll({
            attributes: ['id', 'nome_completo', 'data_nascimento', 'email', 'usuario', 'senha'],
            order: [['id', 'ASC']]
        });

        res.status(200).json(usuarios);
    } catch (erro) {
        next(erro);
    }
};

export const criarUsuario = async (req, res, next) => {
    const { nome_completo, data_nascimento, email, usuario, senha } = req.body;

    try {
        if (!nome_completo || !data_nascimento || !email || !usuario || !senha) {
            throw new Error("Todos os campos são obrigatórios");
        }

        const novoUsuario = await userModel.create({
            nome_completo,
            data_nascimento,
            email,
            usuario,
            senha
        });

        res.status(201).json({
            message: "Usuário criado com sucesso",
            usuario: novoUsuario
        });
    } catch (erro) {
        next(erro);
    }
};

export const login = async (req, res, next) => {
    const { usuario, senha } = req.body;
    try {
        if (!usuario || !senha) {
            throw new Error('Usuário e senha são obrigatórios');
        }

        const usuarioEncontrado = await userModel.findOne({ where: { usuario } });

        if (!usuarioEncontrado || usuarioEncontrado.senha !== senha) {
            return res.status(401).json({ message: 'Usuário ou senha inválidos' });
        }

        res.status(200).json({
            message: 'Usuário logado com sucesso',
            usuario: {
                id: usuarioEncontrado.id,
                nome_completo: usuarioEncontrado.nome_completo
            }
        })
    } catch (erro) {
        next(erro);
    }

}