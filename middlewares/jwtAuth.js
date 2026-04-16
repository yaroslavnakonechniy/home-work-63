const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    const token = req.cookies.token;

    if (!token) return res.status(401).send('No token');

    try {
        const user = jwt.verify(token, 'secret');
        req.user = user;
        next();
    } catch {
        res.status(403).send('Invalid token');
    }
};
