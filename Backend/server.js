require('dotenv').config();

const express = require("express");
const cors=require("cors")
const connection = require('./config/db');
const taskRoute = require('./Routes/task.route');
const userRoute = require('./Routes/user.route');
const port = process.env.PORT || 5050;

//Database connection 


const app= express();

//middleware
app.use(express.json());
app.use(cors())

//API Routes
app.use("/api/task",taskRoute)
app.use("/api/user",userRoute)



app.get("/",(req,res)=>{
    res.send("SERVER IS RUNNING")
})

app.listen(port,async()=>{
    try {
        await connection;
        console.log(`Server is Running at port:-${port}`)
        console.log("Connected to Database")
    } catch (error) {
        console.log(error)
        
    }
})


