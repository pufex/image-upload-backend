import {z} from "zod"

const registerSchema = z.object({
    email: z.email(),
    password: z.string().min(1)
})

export default registerSchema