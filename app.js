import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import imageUploadRouter from "./routers/imageUploadRouter.js"
import bodyParser from "body-parser"

dotenv.config()

const app = express()

app.use(bodyParser)
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/image", imageUploadRouter)

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to the database.")
        app.listen(3002, () => {
            console.log("Listening to requests on port 3002!")
        }) 

    })
    .catch(err => console.log(err))
