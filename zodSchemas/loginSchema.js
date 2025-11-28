import {z} from "zod"

const loginSchema = z.object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(1),
})

export default loginSchema