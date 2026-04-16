const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');
app.engine('ejs', require('ejs').__express);

app.use('/users', require('./routes/userRoutes'));
app.use('/articles', require('./routes/articleRoutes'));
app.use('/auth', require('./routes/authRoutes'));
app.use('/', require('./routes/themeRoutes'));

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});

