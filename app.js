const express = require("express");
const app = express();
const PORT = 3000;

function hello1(req, res, next) {
    res.locals.hello1 = "hello1";
    next();
}

function hello2(req, res, next) {
    res.locals.hello2 = "hello2";
    next();
}

app.use(hello1);
app.use(hello2);

app.use("/users", (req, res) => {
    res.send(`
    <!doctype html>
    <html>
      <head><meta charset="UTF-8"><title>Users Area</title></head>
      <body>
        <h1>Users routes</h1>
        <p>Path: ${req.originalUrl}</p>
        <p>${res.locals.hello1}</p>
        <p>${res.locals.hello2}</p>
      </body>
    </html>
  `);
});

app.use((req, res) => {
    res.send(`
    <!doctype html>
    <html>
      <head><meta charset="UTF-8"><title>General Area</title></head>
      <body>
        <h1>Other routes</h1>
        <p>Path: ${req.originalUrl}</p>
        <p>${res.locals.hello1}</p>
        <p>${res.locals.hello2}</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});
