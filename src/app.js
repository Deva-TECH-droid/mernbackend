const express = require("express");
const app = express();
const path = require("path");
const hbs = require("hbs");

require("./db/conn"); // <-- MongoDB connection

const port = process.env.PORT || 3000;

// paths
const static_path = path.join(__dirname, "../public");
const tamplate_path = path.join(__dirname, "../tamplates/views");
const partials_path = path.join(__dirname, "../tamplates/partials");

// middleware
app.use(express.static(static_path));
app.set("view engine", "hbs");
app.set("views", tamplate_path);
hbs.registerPartials(partials_path);

// routes
app.get("/", (req, res) => {
    res.render("index");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/register", (req, res) => {
    res.render("register");
});

// server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
