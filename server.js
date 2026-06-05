import express from "express";
import Redis from "ioredis";
import mongoose, { mongo } from "mongoose";


const app = express();

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.get("/redis",async(req,res)=>{
    const reply = await redis.ping();
    res.json({redis:reply});
})


app.get("/db",async(req,res)=>{
    const url = process.env.MONGO_URL || "mongodb://localhost:27017/redis";
    if(mongoose.connect.readyState === 0){
        await mongo.connect(url);
    }

    res.json({mongo:"Connected", database:mongoose.connection.name});
})

const BANNER_KEY = "app:banner";

app.post("/banner", async(req,res)=>{
    await redis.set(BANNER_KEY,req.body.message || "Hello i am anku");
    res.json({success:true});
})

app.get("/banner", async(req,res)=>{
    const message = await redis.get(BANNER_KEY) || "Hello i am Harsh";
    res.json({message});
})


app.listen(5020,()=>{
    console.log("Server is running on port 5020");
})