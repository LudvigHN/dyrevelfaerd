"use server"
import { getAccessToken } from "@/lib/auth/accessToken";
import * as z from "zod";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/permissions";

const createAnimalSchema = z.object({
    name: z.string().min(2, "navn skal være mindst 2 karakterer."),
    description: z.string().min(10, "beskrivelse skal være mindst 10 karakterer"),
    age: z.coerce.number().positive("Dage skal være et positivt tal."),
    file: z.file().max(2_000_000, "filen må maksimalt være 2 mb").mime(["image/jpeg"],"filen skal være i jpg format"),
})

export async function tilfoejAction(prevState, formData) {
    await requireUser()
    const data = Object.fromEntries(formData)
    const accessToken = await getAccessToken()


    const validated = createAnimalSchema.safeParse(data)

    if (!validated.success) {
        return {
            values: { ...data }, errors: z.flattenError(validated.error).fieldErrors
        }
    }
    const assetResponse = await fetch("http://localhost:4000/api/v1/assets",{
        method: "POST",
        headers:{
            "Authorization": "Bearer " + accessToken
        },
        body: formData
    })

    const asset = await assetResponse.json()    
    const response = await fetch("http://localhost:4000/api/v1/animals", {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "Authorization": "Bearer " + accessToken
        },
        body: JSON.stringify({ ...validated.data })
    })
    
    const createdAnimal = await response.json()
    
    if (createdAnimal) {
        redirect("/admin")
    }
}