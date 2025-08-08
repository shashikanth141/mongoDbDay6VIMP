//2_jwt/api

const express = require("express");

const mongoose = require("mongoose");

const jwt = require("jsonwebtoken");

const promisify = require("util").promisify;

const app = express();

const cookieParser = require("cookie-parser");
const payload = "1234";

//using Promisify

const promisifiedJWTSign = promisify(jwt.sign);
const promisifiedJWTVerify = promisify(jwt.verify);

app.use(express.json()); //used to get body from req obj

app.use(cookieParser());
const dotEnv = require("dotenv");

dotEnv.config();

const { PORT, DB_USER, DB_PASSWORD, secretKey } = process.env;

/*
res.cookie() is a method used to set a cookie in the HTTP response that is sent to the client's browser
This allows the server to store small pieces of data on the client-side, 
which can then be sent back to the server with subsequent requests.
*/

app.get("/sign", async (req, res) => {
  try {
    const authToken = await promisifiedJWTSign({ data: payload }, secretKey, {
      expiresIn: "1hr",
      algorithm: "HS256",
    });
    res.cookie("jwt", authToken, { maxAge: 1000000000, httpOnly: true });
    res
      .status(200)
      .json({ message: "Signed jwt and sending it in cookie", authToken });
  } catch (error) {
    res.status(400).json({
      message: error.message,
      status: "Failure",
    });
  }
});

app.get("/verify", async (req, res) => {
  try {
    const token = req.cookies.jwt;
    const decodedToken = await promisifiedJWTVerify(token, secretKey);
    res.status(200).json({
      message: "Token Decoded",
      decodedToken,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
      status: "Failure",
    });
  }
});

app.listen(PORT, () => {
  console.log("Server is successfully running on", PORT);
});
