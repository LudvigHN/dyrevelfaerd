"use server"
import * as z from "zod"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
const loginSchema = z.object({
    username: z.string().min(4, "mindst 4 karaterer"),
    password: z.string().min(4, "password skal mindst være 4 karakterer")
})

export default async function loginAction(prevState, formData) {

    const cookieStore = await cookies()

    const username = formData.get("username")
    const password = formData.get("password")

    console.log({ username, password });

    const validated = loginSchema.safeParse({ username, password })

    if (!validated.success) {
        console.log(z.flattenError(validated.error).fieldErrors);

        return {
            username,
            password,
            errors: z.flattenError(validated.error).fieldErrors
        }
    }


    const result = await fetch("http://localhost:4000/auth/token", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(validated.data)
    })

    if(!result.ok){
        return{
            username,
            password,
            errors: {
                formError: "Brugernavn eller adgangskode er forkert"
            }
        }
    }
    const data = await result.json();
    
    cookieStore.set("accessToken",data.token,{
        maxAge: 3600,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })

    redirect("/admin")
}