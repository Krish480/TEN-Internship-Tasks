require("dotenv").config
const express = require('express');
const cors = require("cors")

const app = express();
const port = process.env.PORT || 8080;

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.get("/api/health", (req, res) => {
    res.json({status: "ok"})
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})