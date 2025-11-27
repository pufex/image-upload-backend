import mongoose from "mongoose";

const imageChunkSchema = new mongoose.Schema({
    image_id: {
        type: String,
        required: true,
    },
    chunksNumber: {
        type: Number,
        required: true,
    },
    data: {
        type: String,
        required: true,
    }
}, {timestamps: true})

const imageChunkModel = mongoose.model("ImageChunk", imageChunkSchema)

export default imageChunkModel