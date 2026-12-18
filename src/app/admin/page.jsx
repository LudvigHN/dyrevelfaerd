import { requirePageUser } from "@/lib/auth/permissions";
import Link from "next/link";
export default async function AdminPage() {
    await requirePageUser()
    
    return (
        <main>
            <h1>admin page</h1>
            <Link href="/admin/tilfoej-dyr">tilføj et dyr</Link>
        </main>
    )
}