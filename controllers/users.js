const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { JWT_SECRET } = require('../config');
const BadRequestError = require('../errors/BadRequestError');
const NotFoundError = require('../errors/NotFoundError');
const ConflictError = require('../errors/ConflictError');
const { MESSAGES } = require('../utils/constants');

// Converte os erros do Mongoose nos erros da API
const handleUserError = (err, next) => {
  if (err.name === 'ValidationError') {
    return next(new BadRequestError(MESSAGES.INVALID_DATA));
  }
  if (err.name === 'CastError') {
    return next(new BadRequestError(MESSAGES.INVALID_ID));
  }
  if (err.name === 'DocumentNotFoundError') {
    return next(new NotFoundError(MESSAGES.USER_NOT_FOUND));
  }
  if (err.code === 11000) {
    return next(new ConflictError(MESSAGES.EMAIL_TAKEN));
  }
  return next(err);
};

// GET /users/me — e-mail e nome do usuário logado
module.exports.getCurrentUser = (req, res, next) => {
  User.findById(req.user._id)
    .orFail()
    .then((user) => res.send({ _id: user._id, email: user.email, name: user.name }))
    .catch((err) => handleUserError(err, next));
};

// POST /signup
module.exports.createUser = (req, res, next) => {
  const { email, password, name } = req.body;

  bcrypt
    .hash(password, 10)
    .then((hash) => User.create({ email, password: hash, name }))
    .then((user) => {
      // a resposta não inclui o hash da senha
      res.status(201).send({ _id: user._id, email: user.email, name: user.name });
    })
    .catch((err) => handleUserError(err, next));
};

// POST /signin — devolve um JWT válido por 7 dias
module.exports.login = (req, res, next) => {
  const { email, password } = req.body;

  User.findUserByCredentials(email, password)
    .then((user) => {
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, { expiresIn: '7d' });
      res.send({ token });
    })
    .catch(next);
};
