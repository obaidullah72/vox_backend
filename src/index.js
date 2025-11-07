require("dotenv").config()
require("./config/connection.mongoose")

const express = require("express")
const app = express()

const corsMiddleware = require("./config/corsConfig")
const requestLogger = require("./middleware/requestLogger")
const notFoundHandler = require("./middleware/notFoundHandler")
const myAppRoutes = require("./routes/index")

const PORT = process.env.PORT || 8001
app.use(requestLogger);

app.use(corsMiddleware);
app.use(express.json());

app.get("/", (req, res) => {
    res.end("Welcome to vox_backend Server!");
});

app.use("/api", myAppRoutes)

// 🛑 error handle for unknown route
app.use(notFoundHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port http://127.0.0.1:${PORT}/`)
})