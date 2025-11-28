import userModel from "../models/userModel.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import registerSchema from "../zodSchemas/registerSchema.js"
import loginSchema from "../zodSchemas/loginSchema.js"

export const register = async (req, res) => {
    try {
        const result = registerSchema.safeParse(req.body)
        if (result.success === false) {
            return res.sendStatus(400)
        }

        const { email, password } = result.data

        const existingUser = await userModel.findOne({ email })
        if (existingUser) {
            return res.sendStatus(409)
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new userModel({ ...data, password: hashedPassword })
        await newUser.save()
        res.sendStatus(201)
    } catch (err) {
        console.log(err)
        res.sendStatus(500)
    }
}

export const login = async (req, res) => {
    try {
        const result = loginSchema.safeParse(req.body)
        if (result.success === false) {
            return res.sendStatus(400)
        }

        const { email, password } = result.data
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.sendStatus(404)
        }

        const isMatching = await bcrypt.compare(password, user.password)
        if (!isMatching) {
            return res.sendStatus(409)
        }

        const payloadObject = {
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin
        }

        const refreshToken = jwt.sign(
            payloadObject,
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: "7d" }
        )

        const accessToken = jwt.sign(
            payloadObject.
                process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "1h" }
        )

        res.cookie("image-upload-cookie", refreshToken, { httpOnly: true, secure: true, maxAge: 1000 * 60 * 60 * 24 * 7 })
        res.json({ user, accessToken })
    } catch (err) {
        console.log(err)
        res.sendStatus(500)
    }
}

export const refresh = async (req, res) => {
    if (!req.headers["authorization"]) {
        return res.sendStatus(401)
    }

    const token = req.headers["authorization"].split(" ")[1]
    jwt.verify(
        token,
        process.env.REFRESH_TOKEN_SECRET,
        async (err, encoded) => {
            if (err) {
                return res.sendStatus(401)
            }

            const { _id } = encoded
            const user = await userModel.findById(_id);
            if (!user) {
                return res.sendStatus(401)
            }

            const tokenPayload = {
                _id: user._id,
                name: user.name,
                email: user.emai,
                isAdmin: user.isAdmin
            }

            const accessToken = jwt.sign(
                tokenPayload,
                process.env.ACCESS_TOKEN_SECRET,
                { expiresIn: "1h" }
            )

            res.json({user, accessToken})
        }
    )
}