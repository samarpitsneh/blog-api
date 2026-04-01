const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { url } = require("inspector");

const app = express();


//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));


if (!fs.existsSync("./data")) {
    fs.mkdirSync("./data");
}






app.listen(3000, () => {
    console.log("server is running on port 3000");
});

