const router = require('express').Router();
const usersRouter = require('./users');
const articlesRouter = require('./articles');
const { login, createUser } = require('../controllers/users');
const auth = require('../middlewares/auth');
const { validateSignup, validateSignin } = require('../middlewares/validation');
const NotFoundError = require('../errors/NotFoundError');
const { MESSAGES } = require('../utils/constants');

// rotas públicas
router.get('/health', (req, res) => res.send({ status: 'ok' }));
router.post('/signup', validateSignup, createUser);
router.post('/signin', validateSignin, login);

// todas as rotas abaixo exigem autorização
router.use(auth);
router.use('/users', usersRouter);
router.use('/articles', articlesRouter);

router.use((req, res, next) => {
  next(new NotFoundError(MESSAGES.NOT_FOUND));
});

module.exports = router;
