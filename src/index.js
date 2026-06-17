// import mongoose from "mongoose";
// import {DB_NAME} from "./constants";

//require ('dotenv').config({path:'./env'})
import dotenv from "dotenv"
import connectDB from "./db/index.js";

dotenv.config({
    path:'./env'
})


connectDB()

// 1st apporch
// import express from "express"
// const app= express()
// // function connectDB(){
    
// // } 1st method but professional code me kabhi bhi direct nahi likhte
// // method 2 async await method or if e method mostly used
// (async () =>{
//     try{
//       await  mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//       app.on("error",(error)=>{
//         console.log("ERRR:" error);
//         throw error
//       })
//       app.listen (process.env.PORT,()=>{
//         console.log(`app is listening on port ${process.env.PORT}`);
//       })
//     }catch(error){
//       console.error("ERROR:", error)  
//       throw err
//     }
// }) ()
