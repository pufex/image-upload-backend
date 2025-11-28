import imageDeclarationModel from "../models/imageDeclarationModel.js"
import imageChunkModel from "../models/imageChunkModel.js"
import inRange from "../helpers/inRange.js"

export const imageUploadDeclaration = async (req, res) => {
    const {size, chunksAmount} = req.body
    try{
        const imageDeclaration = new imageDeclarationModel({size, chunksAmount})
        const declaration_id = imageDeclaration._id
        await imageDeclaration.save()
        res.json({declaration_id})
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

export const imageUploadChunk = async (req, res) => {
    const {image_id, chunksNumber, data} = req.body
    try{
        const imageDeclaration = await imageDeclarationModel.findById(image_id)
        
        if(!imageDeclaration || !inRange(chunksNumber, 1, imageDeclaration.chunksAmount)){
            console.log("Bad request - error")
            return res.sendStatus(409)
        }

        const existingChunk = await imageChunkModel.findOne({chunksNumber, image_id})
        if(existingChunk){
            console.log("Chunk found - error")
            return res.sendStatus(409)
        }

        console.log(data, image_id, chunksNumber)

        const newChunk = new imageChunkModel({image_id, chunksNumber, data})
        await newChunk.save()
        res.sendStatus(200)
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}