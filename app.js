import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import imageUploadRouter from "./routers/imageUploadRouter.js"
import AuthRouter from "./routers/authRouter.js"
import bodyParser from "body-parser"
import cookieParser from "cookie-parser"
import cors from "cors"
import credentials from "./middleware/credentials.js"
import morgan from "morgan"

dotenv.config()

const app = express()

app.use(morgan("dev"))
app.use(credentials)
app.use(cors({origin: "http://localhost:5173"}))
app.use(bodyParser.json())
app.use(cookieParser())
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/image", imageUploadRouter)
app.use("/auth", AuthRouter)

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to the database.")
        app.listen(3002, () => {
            console.log("Listening to requests on port 3002!")
        }) 

    })
    .catch(err => console.log(err))
