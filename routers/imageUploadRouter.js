import express from "express"
import { getImageChunk, getImageDeclarationsPage, imageUploadChunk, imageUploadDeclaration } from "../controllers/imageUploadControllers.js"

const imageUploadRouter = express.Router()

imageUploadRouter.post("/declaration", imageUploadDeclaration)
imageUploadRouter.post("/upload", imageUploadChunk)
imageUploadRouter.get("/:page", getImageDeclarationsPage)
imageUploadRouter.post("/", getImageChunk)

export default imageUploadRouter