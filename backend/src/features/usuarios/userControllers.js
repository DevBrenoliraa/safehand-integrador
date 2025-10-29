import { userModel } from "./userModel.js";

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

export const atualizarUsuario = async (req, res, next) => {
    const { id } = req.params;
    const { nome_completo, data_nascimento, email, usuario, senha } = req.body;
  
    try {
      if (!id) {
        const err = new Error("Id é obrigatório");
        err.statusCode = 400;
        throw err;
      }
  
      const usuarioEncontrado = await userModel.findByPk(id, {
        attributes: ["id", "nome_completo", "data_nascimento", "email", "usuario", "senha"]
      });
  
      if (!usuarioEncontrado) {
        const err = new Error("Usuário não encontrado");
        err.statusCode = 404;
        throw err;
      }
  
      if (nome_completo !== undefined) usuarioEncontrado.nome_completo = nome_completo;
      if (data_nascimento !== undefined) usuarioEncontrado.data_nascimento = data_nascimento;
      if (email !== undefined) usuarioEncontrado.email = email;
      if (usuario !== undefined) usuarioEncontrado.usuario = usuario;
      if (senha !== undefined) usuarioEncontrado.senha = senha;
  
      await usuarioEncontrado.save();
  
      res.status(200).json({
        message: "Usuário atualizado com sucesso",
        usuario: usuarioEncontrado
      });
    } catch (erro) {
      next(erro);
    }
  };

  export const deletarUsuario = async (req, res, next) => {
    const { id } = req.params;
  
    try {
      if (!id) {
        const err = new Error("Id é obrigatório");
        err.statusCode = 400;
        throw err;
      }
  
      const usuarioDeletado = await userModel.destroy({ where: { id } });
  
      if (usuarioDeletado === 0) {
        const err = new Error("Usuário não encontrado");
        err.statusCode = 404;
        throw err;
      }
  
      res.status(204).send();
    } catch (erro) {
      next(erro);
    }
  };
  