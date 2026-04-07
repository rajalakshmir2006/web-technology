const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/user", (req, res) => {
    const name = req.query.name;
    const age = req.query.age;
    res.send(`Name: ${name}, Age: ${age}`);
});

app.post("/submit", (req, res) => {
    const name = req.body.name;
    const age = req.body.age;

    res.send(`Received: ${name}, ${age}`);
});
app.get("/", (req, res) => {
    res.send("Server working 👍");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});