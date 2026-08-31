//External Modules
const express = require('express');
//Local Modules
const userRouter = require('./Routes/userRouter');

const hostRouter = require('./Routes/hostRouter');
const app = express();

 app.use((req,res,next) => {
    console.log("First Middleware",req.url, req.method);
    next();
}); 

app.use(express.urlencoded());

app.use(userRouter);
app.use("/host",hostRouter);
app.use((req,res,next) => {
    console.log("Last Middleware",req.url, req.method);
    res.send(` <center><h1>404 Not Found</h1></center>
    <a href="/">Go back to home</a>
        `);
});

const PORT = 3009;
app.listen(PORT, () => {
    console.log(`Server is running on address http://localhost:${PORT}  `   );
});