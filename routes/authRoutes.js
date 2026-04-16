const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username !== 'admin' || password !== '1234') {
        return res.status(401).send('Wrong credentials');
    }

    const token = jwt.sign(
        { username },
        'secret',
        { expiresIn: '1h' }
    );

    res.cookie('token', token, {
        httpOnly: true
    });

    res.send('Logged in');
});

module.exports = router;
