require('dotenv').config();
const express = require("express")
const usermodel = require("./models/user")
const postmodel = require("./models/post")
const app = express();


app.get("/", (req,res)=>{
    res.send("heyy")
})

app.get("/create",async (req,res)=>{
    let user = await usermodel.create({
        username: "abhi",
        age: 25,
        email: "abhi007@gmail.com",
    });
    res.send(user)
})

app.get("/post/create", async(req,res)=>{
    let post = await postmodel.create({
        postdata: "heyyyy this is the basic data association project",
        user: "6923d5d572cd1bb271a5db01"
    })
    let user = await usermodel.findOne({_id: "6923d5d572cd1bb271a5db01"})
    user.posts.push(post._id)
    await user.save()
    res.send({post, user})
})

app.listen(3000)