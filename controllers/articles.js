const Article = require('../models/article');
const BadRequestError = require('../errors/BadRequestError');
const NotFoundError = require('../errors/NotFoundError');
const ForbiddenError = require('../errors/ForbiddenError');
const { MESSAGES } = require('../utils/constants');

const handleArticleError = (err, next) => {
  if (err.name === 'ValidationError') {
    return next(new BadRequestError(MESSAGES.INVALID_DATA));
  }
  if (err.name === 'CastError') {
    return next(new BadRequestError(MESSAGES.INVALID_ID));
  }
  if (err.name === 'DocumentNotFoundError') {
    return next(new NotFoundError(MESSAGES.ARTICLE_NOT_FOUND));
  }
  return next(err);
};

// GET /articles — só os artigos do usuário logado, os mais recentes primeiro
module.exports.getArticles = (req, res, next) => {
  Article.find({ owner: req.user._id })
    .sort({ _id: -1 })
    .then((articles) => res.send(articles))
    .catch(next);
};

// POST /articles
module.exports.createArticle = (req, res, next) => {
  const {
    keyword, title, text, date, source, link, image,
  } = req.body;

  Article.create({
    keyword, title, text, date, source, link, image, owner: req.user._id,
  })
    .then((article) => {
      // o campo owner não é devolvido ao cliente
      const data = article.toObject();
      delete data.owner;
      res.status(201).send(data);
    })
    .catch((err) => handleArticleError(err, next));
};

// DELETE /articles/:articleId — só o dono pode excluir
module.exports.deleteArticle = (req, res, next) => {
  Article.findById(req.params.articleId)
    .select('+owner')
    .orFail()
    .then((article) => {
      if (article.owner.toString() !== req.user._id) {
        throw new ForbiddenError(MESSAGES.FORBIDDEN_DELETE);
      }
      return article
        .deleteOne()
        .then(() => res.send({ message: MESSAGES.ARTICLE_DELETED, _id: article._id }));
    })
    .catch((err) => handleArticleError(err, next));
};
