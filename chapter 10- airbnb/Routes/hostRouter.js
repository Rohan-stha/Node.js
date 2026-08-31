//External Modules
const express = require('express');
const hostRouter = express.Router();


hostRouter.get("add-home",(req,res,next) => {
    console.log("Add Home Middleware",req.url, req.method);
    res.send(`<p>Register youre home here:</p>
    <form action="/host/add-home" method="POST">
        <input type="text" name="homeName" placeholder="Enter home name">
        <input type="text" name="homeAddress" placeholder="Enter home address">
        <input type="submit" value="submit">
    </form>
        `);
});




hostRouter.post("add-home",(req,res,next) => {
    console.log(req.body);

    console.log("Add Home Middleware",req.url, req.method);
    res.send(`<p>Home added successfully!</p>
    <a href="/">Go back to home</a>
        `);
})

module.exports = hostRouter;