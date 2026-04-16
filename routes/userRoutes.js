const express = require('express');
const router = express.Router();

const users = [
    { id: 1, name: 'Ivan' },
    { id: 2, name: 'Petro' }
];

router.get('/', (req, res) => {
    res.render('users/index', { users });
});

router.get('/:userId', (req, res) => {
    const user = users.find(u => u.id == req.params.userId);
    res.render('users/user', { user });
});

module.exports = router;
