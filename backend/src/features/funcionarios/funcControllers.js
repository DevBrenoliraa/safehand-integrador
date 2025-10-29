import { funcModel } from "./funcModel.js";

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

export const atualizarFuncionario = async (req, res, next) => {
    const { id } = req.params;
    const { nome, data_nascimento, email, funcao } = req.body;
  
    try {
      if (!id) {
        const err = new Error("Id é obrigatório");
        err.statusCode = 400;
        throw err;
      }
  
      const funcionario = await funcModel.findByPk(id, {
        attributes: ["id", "nome", "data_nascimento", "email", "funcao"]
      });
  
      if (!funcionario) {
        const err = new Error("Funcionário não encontrado");
        err.statusCode = 404;
        throw err;
      }
  
      if (nome !== undefined) funcionario.nome = nome;
      if (data_nascimento !== undefined) funcionario.data_nascimento = data_nascimento;
      if (email !== undefined) funcionario.email = email;
      if (funcao !== undefined) funcionario.funcao = funcao;
  
      await funcionario.save();
  
      res.status(200).json({
        message: "Funcionário atualizado com sucesso",
        funcionario
      });
    } catch (erro) {
      next(erro);
    }
  };

  export const deletarFuncionario = async (req, res, next) => {
    const { id } = req.params;
  
    try {
      if (!id) {
        const err = new Error("Id é obrigatório");
        err.statusCode = 400;
        throw err;
      }
  
      const funcionarioDeletado = await funcModel.destroy({ where: { id } });
  
      if (funcionarioDeletado === 0) {
        const err = new Error("Funcionário não encontrado");
        err.statusCode = 404;
        throw err;
      }
  
      res.status(204).send();
    } catch (erro) {
      next(erro);
    }
  };
  
