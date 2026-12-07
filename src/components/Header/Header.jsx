import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Header() {
    return <header>
        <div><Image src="/logo.png" width={50} height={70} alt='Logo'></Image></div>
        <nav><ul>
            <li><Link href="/hjem">Hjem</Link></li>
            <li><Link href="/frivillig">Bliv Frivillig</Link></li>
            <li><Link href="/adopter">Adopter et dyr</Link></li>
        </ul></nav>
    </header>

}
