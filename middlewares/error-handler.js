const { isCelebrateError } = require('celebrate');
const { MESSAGES } = require('../utils/constants');

// Tratamento de erros centralizado: a resposta tem apenas o campo message
module.exports = (err, req, res, next) => {
  if (isCelebrateError(err)) {
    const details = [...err.details.values()].map((detail) => detail.message).join('; ');
    return res.status(400).send({ message: `Dados inválidos: ${details}` });
  }

  // JSON mal formado no corpo da requisição
  if (err.type === 'entity.parse.failed') {
    return res.status(400).send({ message: MESSAGES.INVALID_DATA });
  }

  const { statusCode = 500, message } = err;

  return res.status(statusCode).send({
    message: statusCode === 500 ? MESSAGES.SERVER_ERROR : message,
  });
};
