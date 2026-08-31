
//External Modules
const express = require('express');

//Local Modules
const requestHandler = require('./user');

const app = express();

app.use("/",(req,res,next) => {
    console.log("first Middleware",req.url, req.method);
    res.send("<p>OK I am started</p>");
    next();
});


app.use("/submit-details",(req,res,next) => {
    console.log("Second Middleware",req.url, req.method);
//    res.send('<h1> Hello from Express</h1>');
   res.send('<marquee><h1> Hello from Express</h1></marquee>'
   ) ;
});


const PORT = 3009;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
