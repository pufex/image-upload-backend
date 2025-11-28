import imageDeclarationModel from "../models/imageDeclarationModel.js"
import imageChunkModel from "../models/imageChunkModel.js"
import inRange from "../helpers/inRange.js"

export const getImageDeclarationsCount = async (req, res) => {
    try{
        let i = 0;
        const count = await imageDeclarationModel.countDocuments()
        console.log(count)
        res.json({declarationsCount: count})
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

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

export const getImageDeclarationsPage = async (req, res) => {
    const page = req.params.page
    try{
        const paginatedDeclarations = await imageDeclarationModel.find()
            .limit(10)
            .skip((page-1) * 10)
        res.json(paginatedDeclarations)
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

export const getImageChunk = async (req, res) => {
    const {chunksNumber, image_id} = req.body
    try{

        const declaration = await imageDeclarationModel.findById(image_id)
        if(!declaration){
            return res.sendStatus(404)
        }

        const chunk = await imageChunkModel.findOne({chunksNumber, image_id})
        if(!chunk){
            return res.sendStatus(404)
        }
        
        res.json(chunk);
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

export const deleteImageById = async (req, res) => {
    const id = req.params.id
    try{    
        await imageDeclarationModel.findByIdAndDelete(id);
        await imageChunkModel.deleteMany({image_id: id})
        res.sendStatus(200)
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}