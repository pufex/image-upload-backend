import express from "express"
import { imageUploadChunk, imageUploadDeclaration } from "../controllers/imageUploadControllers.js"

const imageUploadRouter = express.Router()

imageUploadRouter.post("/declaration", imageUploadDeclaration)
imageUploadRouter.post("/upload", imageUploadChunk)

export default imageUploadRouter