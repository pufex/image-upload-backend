import imageDeclarationModel from "../models/imageDeclarationModel.js"

export const imageUploadDeclaration = async (req, res) => {
    const {size, chunksAmount} = req.body
    try{
        const imageDeclaration = new imageDeclarationModel({size, chunksAmount})
        const declaration_id = imageDeclaration._id
        res.json({declaration_id})
    }catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}