require("dotenv").config();

const express = require("express");

const app = express();//Allow express to read JSON data in the request body

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("My Week 2 API");
});

app.post("/user", (req, res) => {
    const name = req.body.name;
    const email = req.body.email;
   
    if (!name || !email) {
        return res.status(400).send("Name and email are required");
    }

    res.send(`Hello, ${name}!`);
});

app.get("/user/:id", (req, res) => {
    const id = req.params.id;

    res.send(`User ${id} profile`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});