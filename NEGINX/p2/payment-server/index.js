require("dotenv").config();

const express = require("express");

const app = express();
const SID = process.env.SID+" Payment" || "UNKNOWN";

app.use((req, res, next) => {
    console.log({
        time: new Date().toLocaleString(),
        method: req.method,
        path: req.originalUrl,
        clientIP: req.ip,
        forwardedIP: req.headers["x-forwarded-for"] || "Direct Request",
        serverName: SID,
        userAgent: req.headers["user-agent"]
    });

    next();
});

app.get("/health", (req, res) => {
    res.status(200).json({
        message: "Payment Server is healthy",
        serverId: SID
    });
});

// 404 Route Not Found Middleware
app.use((req, res) => {
    res.status(404).json({
        message: "Route Not Found",
        requestedUrl: req.originalUrl,
        method: req.method,
        serverId: SID
    });
});

app.listen(5000, () => {
    console.log(`${SID} Server started on port 5000`);
});