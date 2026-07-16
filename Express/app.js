// import express from "express"
// import productRouter from "./Routes/product.routes.js"


// const express = require("express")
// const app = express()

// const PORT =8000;

// app.use(express.json())

// // app.get("/:id",(req,res) => {
// //     const {id} = req.params;
// //     console.log(id)

// //     res.status(200).json({
// //         success:"True",
// //         message:"Welcome to Icp confession server"
// //     })
// // })
// // app.post("/post",(req,res) => {
// //     const {email, password} = req.body;
// //     res.status(201).json({
// //         success:"True",
// //         message:"Post created successfully",
// //         email:email,
// //         password:password
// //     })
// // })
// // app.put("/update",(req,res) => {
// //     const {email, password} = req.body;
// //     res.status(200).json({
// //         success:"True",
// //         message:"Post updated successfully",
// //        email:email,
// //        password:password
// //     })
// // })

// app.use("/",productRouter)

// app.listen(PORT,()  => {
//     console.log(`Icp confession server is listening @ ${PORT}`)
// })


import express from "express";
import productRouter from "./routes/product.routes.js";

const app = express()
 
const PORT = 8000

app.use(express.json())

app.use("/",productRouter)

app.listen(PORT,()=>{
    console.log(`ICP CONFESSION SERVER IS LISTENING @ ${PORT}`)
})
