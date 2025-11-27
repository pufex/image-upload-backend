import mongoose from "mongoose"

const fileDeclarationSchema = new mongoose.Schema({
    chunksAmount: {
        type: Number,
        required: true,
    },
    size: {
        type: Number,
        required: true,
    }
}, {timestamps: true})

const fileDeclarationModel = mongoose.model("ChunkDeclaration", fileDeclarationSchema)

export default fileDeclarationModel