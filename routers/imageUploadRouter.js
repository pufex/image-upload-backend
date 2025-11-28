import express from "express"
import { deleteImageById, getImageChunk, getImageDeclarationsCount, getImageDeclarationsPage, imageUploadChunk, imageUploadDeclaration } from "../controllers/imageUploadControllers.js"
import verifyJWT from "../middleware/verifyJWT.js"
import verifyAdmin from "../middleware/verifyAdmin.js"

const imageUploadRouter = express.Router()

imageUploadRouter.get("/declarations/count", getImageDeclarationsCount)
imageUploadRouter.post("/declaration", imageUploadDeclaration)
imageUploadRouter.post("/upload", imageUploadChunk)
imageUploadRouter.get("/:page", getImageDeclarationsPage)
imageUploadRouter.post("/", getImageChunk)
imageUploadRouter.delete("/:id", verifyJWT, verifyAdmin, deleteImageById)

export default imageUploadRouter