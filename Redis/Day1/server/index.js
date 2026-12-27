require('dotenv').config();

const express = require('express');
const app = express();
const userRoutes = require('./routes/user');
const RedisService = require("./services/RedisService");

const PORT = process.env.PORT || 3000;

app.use("/health", (req, res) => {
  return res.status(200).json({messsage: "Connect to server"});
});

// Use the user routes
app.use('/user', userRoutes);

app.use((req, res) => {
    return res.status(404).json({
        message: `${req.url} : Route Not Found`
    });
});


app.listen(PORT, async () => {
    try {
        await RedisService.ping();
        console.log(`Server is running on port ${PORT}`);
    } catch (error) {
        console.log('Redis Connection Error:', error.message);
    }
});