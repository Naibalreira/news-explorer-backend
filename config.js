require('dotenv').config();

const {
  NODE_ENV,
  JWT_SECRET,
  PORT = 3001,
} = process.env;

const LOCAL_MONGO_URL = 'mongodb://localhost:27017/newsexplorer';
const ATLAS_USER = 'nayarabalreira_db_user';
const ATLAS_HOST = 'cluster0.2ium2sr.mongodb.net';
const DB_NAME = 'newsexplorer';

// Limpa o valor da variável (espaços, aspas ou "MONGO_URL=" colados por engano)
const cleanValue = (value = '') => value
  .trim()
  .replace(/^["']|["']$/g, '')
  .replace(/^MONGO_URL\s*=\s*/i, '')
  .replace(/^["']|["']$/g, '')
  .trim();

const getMongoUrl = () => {
  const value = cleanValue(process.env.MONGO_URL);

  if (!value) {
    return LOCAL_MONGO_URL;
  }

  if (value.startsWith('mongodb://') || value.startsWith('mongodb+srv://')) {
    return value;
  }

  // Se só a senha do banco foi informada, monta o endereço do MongoDB Atlas
  const password = encodeURIComponent(value);
  return `mongodb+srv://${ATLAS_USER}:${password}@${ATLAS_HOST}/${DB_NAME}?retryWrites=true&w=majority`;
};

// Sites que podem chamar a API pelo navegador
const ALLOWED_ORIGINS = [
  'https://naibalreira.github.io',
  'http://localhost:3000',
  'http://localhost:5173',
];

module.exports = {
  PORT,
  IS_PRODUCTION: NODE_ENV === 'production',
  // Em produção a chave vem das variáveis de ambiente; em desenvolvimento usamos uma chave de teste
  JWT_SECRET: NODE_ENV === 'production' ? JWT_SECRET : 'dev-secret',
  MONGO_URL: getMongoUrl(),
  ALLOWED_ORIGINS,
};
