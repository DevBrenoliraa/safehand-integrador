export function erroHandler(erro, req, res, next) {
    console.log(erro);
    const statusCode = erro.statusCode || 500;
    const message = erro.message || "Erro interno";
    res.status(statusCode).json({
        sucesso: false,
        statusCode,
        message
    });
};