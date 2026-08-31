//External Modules
const express = require('express');
const userRouter = express.Router();

userRouter.get("/",(req,res,next) => {
    console.log("Home Middleware",req.url, req.method);
    res.send(`<p>Welcome to airbnb</p>
        <a href="/host/add-home">Add home</a>
        `);
});
module.exports = userRouter;