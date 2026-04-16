const express = require('express');
const router = express.Router();
const jwtAuth = require('../middlewares/jwtAuth');

const articles = [
    { id: 1, title: 'Article 1' },
    { id: 2, title: 'Article 2' }
];

router.get('/', jwtAuth, (req, res) => {
    res.render('articles/index.ejs', { articles });
});

router.get('/:articleId', jwtAuth, (req, res) => {
    const article = articles.find(a => a.id == req.params.articleId);
    res.render('articles/article.ejs', { article });
});

module.exports = router;
