const express=require("express");
const routers=express.Router();
const {Login,Register}=require("../controller/login");

routers.route("/login").post(Login);
routers.route("/signup").post(Register);

module.exports=routers;