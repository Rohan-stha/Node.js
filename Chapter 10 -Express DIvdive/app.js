const express = require('express');
const bodyParser = require('body-parser');


const app = express();


app.use((req, res, next) => {
    console.log("first Middleware", req.url, req.method);
    next();
});

app.use((req, res, next) => {
    console.log("Second Middleware", req.url, req.method);
    next();
});

// app.use((req,res,next) => {
//     console.log("Third Middleware",req.url, req.method);
//     res.send('<h1> Hello from Express</h1>');
// });

app.get("/", (req, res, next) => {
    console.log("Handling / for GET", req.url, req.method);
    res.send('<h1> welcome to home</h1>');

});


app.get("/contact-us", (req, res, next) => {
    console.log("Handling /contact-us for GET", req.url, req.method);
    res.send(`<h1> Contact Us Page</h1>
        
        <form action="/contact-us" method="POST">
            <input type="text" name="name" placeholder="Enter your name" required>
            <input type="email" name="email" placeholder="Enter your email" required>
            <input type="submit" value="Submit">
        </form>
        `);

});
app.post("/contact-us", (req, res, next) => {
    console.log("first handling", req.url, req.method, req.body);
    next();

})
app.use(bodyParser.urlencoded());

app.post("/contact-us", (req, res, next) => {
    console.log("Handling /contact-us for POST", req.url, req.method, req.body);
    res.send(`<h1> Thank you for submitting your details</h1>
        <p>We will get back to you soon.</p>
        `);
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});