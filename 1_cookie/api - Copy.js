
//1_cookies/api


const express = require("express");
const dotEnv = require("dotenv");
const cookies = require("cookies");
const cookieParser = require("cookie-parser");

const app = express();
app.use(cookieParser());
app.use(express.json());

dotEnv.config();

const { PORT } = process.env;

//Creating cookie
app.get("/", (req, res) => {
  res.cookie("prevPage", "home", { maxAge: 3600000, httpOnly:true });
  res.status(200).json({message : "ThankYou for Visiting"})
});


//By using req, get the cookies req.cookies.cookie_name

app.get('/product', (req, res) =>{
    msg =""
    if(req.cookies.prevPage){
        res.send("You Already Visited")
    }
    res.status(200).json({
        message : "Thankyou onceAgain for visiting",
    })
})

//By res.clearCookie clear the older cookie 

app.get('/clear', (req, res) =>{
    res.clearCookie('prevPage', {path : '/'})
    res.status(200).json({message : 'Cookie Cleared'})
})


app.listen(PORT, () => {
  console.log("Server running on ", PORT);
});
