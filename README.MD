This project is a Node.js application built with Express.js using MVC architecture.  
    JWT authentication stored in cookies
    Cookies for user preferences (theme)
    Static files (including favicon)

project/
│
├── public/
│   └── favicon.ico
│   └── style.css
│
├── views/
│   ├── users/ (PUG)
│   │   ├── index.pug
│   │   └── user.pug
│   │
│   ├── articles/ (EJS)
│       ├── index.ejs
│       └── article.ejs
│
├── routes/
│   ├── userRoutes.js
│   ├── articleRoutes.js
│   ├── authRoutes.js
│   └── themeRoutes.js
│
├── middlewares/
│   └── jwtAuth.js
│
└── app.js

Installation and launch
    Clone the repository
        git clone git@github.com:yaroslavnakonechniy/home-work-63.git
        cd <project-folder>
    Install dependencies
        npm install ejs
        npm install express
        npm install pug
        npm init -y
        npm install cookie-parser 
        npm install jsonwebtoken
    Start the server
        node app.js
    The server will be available:
        http://localhost:3000

Routes
    Home
        GET / → Home page
    Users (PUG)
        GET /users → List of users
        GET /users/:userId → User details
    Articles (EJS)
        GET /articles → List of articles (protected)
        GET /articles/:articleId → Article details (protected)
    Authentication
        POST /auth/login → Login user and generate JWT
        POST /auth/register → Register user (mock or basic)
    Theme (Cookies)
        POST /set-theme → Save user theme
        GET /get-theme → Get saved theme
