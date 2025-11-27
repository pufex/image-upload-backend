import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import imageUploadRouter from "./routers/imageUploadRouter"

dotenv.config()

const app = express()

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to the database.")
        app.listen(3002, () => {
            console.log("Listening to requests on port 3002!")
        }) 

    })
    .catch(err => console.log(err))

app.use("/image", imageUploadRouter)


