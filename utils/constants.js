const URL_REGEX = /^https?:\/\/(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}(:\d+)?(\/[^\s]*)?$/;

const MESSAGES = {
  NOT_FOUND: 'A solicitação não foi encontrada',
  USER_NOT_FOUND: 'Usuário não encontrado',
  ARTICLE_NOT_FOUND: 'Artigo não encontrado',
  FORBIDDEN_DELETE: 'Você só pode excluir os artigos que salvou',
  EMAIL_TAKEN: 'Já existe um usuário com este e-mail',
  WRONG_CREDENTIALS: 'E-mail ou senha incorretos',
  AUTH_REQUIRED: 'Autorização necessária',
  INVALID_DATA: 'Dados inválidos fornecidos',
  INVALID_ID: 'ID inválido',
  SERVER_ERROR: 'Ocorreu um erro no servidor',
  TOO_MANY_REQUESTS: 'Muitas solicitações. Tente novamente em alguns minutos',
  ARTICLE_DELETED: 'Artigo removido',
};

module.exports = { URL_REGEX, MESSAGES };
