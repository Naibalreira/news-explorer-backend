const mongoose = require('mongoose');
const { URL_REGEX } = require('../utils/constants');

const urlField = {
  type: String,
  required: true,
  validate: {
    validator: (v) => URL_REGEX.test(v),
    message: (props) => `${props.value} não é um link válido`,
  },
};

const articleSchema = new mongoose.Schema({
  keyword: { type: String, required: true },
  title: { type: String, required: true },
  text: { type: String, required: true },
  date: { type: String, required: true },
  source: { type: String, required: true },
  link: urlField,
  image: urlField,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
    select: false,
  },
});

module.exports = mongoose.model('article', articleSchema);
