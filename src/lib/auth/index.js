import "server-only"
import { getAccessToken } from "./accessToken";

export default async function auth() {
    const accessToken = await getAccessToken()

    if (!accessToken) return null;

    const response = await fetch("http://localhost:4000/api/v1/users/me", {
        method: "GET",
        headers: {
            authorization: "Bearer " + accessToken
        },
        cache: "no-store"
    })

    if (!response.ok) return null;
    console.log("Access token exists:", !!accessToken);
    console.log("Response status:", response.status);
    console.log("Response content type:", response.headers.get("content-type"));
    let user = await response.json()
    return { user };

}