require("dotenv").config
const express = require('express');
const cors = require("cors")
const itemRoutes = require('./routes/itemRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
const port = process.env.PORT || 8080;

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    })
})

app.use("/api/items", itemRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})