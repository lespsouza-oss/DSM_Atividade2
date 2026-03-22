const dotenv = require ("dotenv");
dotenv.config({quiet: true});

const path = require("path");

const express = require("express");

const app = express();

const PORT = process.env.PORT;

const publicPath = path.join(__dirname,"public");
const pagesPath = path.join(publicPath, "pages" );


app.listen(PORT, function () {
console.log(`Rodando em http://localhost:${PORT}`)
});

app.get("/", function(req, res){
    const filepath = path.join(pagesPath, "index.html")
    res.sendFile(filepath)
});

app.use("/assets", express.static(path.join(publicPath, "assets")));
