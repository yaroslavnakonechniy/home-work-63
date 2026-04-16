const express = require('express');
const router = express.Router();

router.post('/set-theme', (req, res) => {
    const { theme } = req.body;

    res.cookie('theme', theme, {
        maxAge: 24 * 60 * 60 * 1000
    });

    res.send('Theme saved');
});

router.get('/get-theme', (req, res) => {
    res.send(req.cookies.theme || 'light');
});

module.exports = router;
