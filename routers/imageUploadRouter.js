import express from "express"

const imageUploadRouter = express.Router()

imageUploadRouter.post("/declaration")
imageUploadRouter.post("/upload")

export default imageUploadRouter