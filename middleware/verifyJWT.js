import jwt from "jsonwebtoken"
import userModel from "../models/userModel.js"

const verifyJWT = (req, res, next) => {
    const authHeader = req.headers["authorization"]
    if(!authHeader){
        return res.sendStatus(403)
    }

    const token = req.headers["authorization"].split(" ")[1]
    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        async (err, encoded) => {
            if(err){
                return res.sendStatus(403)
            }

            const {_id} = encoded
            const user = await userModel.findById(_id)
            if(!user){
                return res.sendStatus(403)
            }

            req.user = user
            next();
        }
    )
}

export default verifyJWT