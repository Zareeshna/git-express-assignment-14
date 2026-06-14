const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;

//middleware
app.use(cookieParser());

app.use((req, res, next)=>{
    console.log("Request received!");
    next();
});

//Home Route
app.get("/", (req, res)=>{
    res.json({
        "success": true,
        "message": "Welcome to Express Server"
    });
});

//Controller Function
const userController = (req, res)=>{
    res.json({
        "name": "John Doe",
        "role": "student"
    });
};
app.get('/user', userController);

// cookie 
app.get('/login', (req,res)=>{
    res.cookie('user', 'john', {httpOnly: true});
    res.send("Cookie has been sent successfully!");
})

app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`); 
});