import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Header() {
    return <header>
        <div className='header__content'><Image src={"/logo.png"} width={50} height={70} alt='Logo'className='header__logo' ></Image>
        <h2>Foreningen for Dyrevelfærd</h2>
        </div>
        <nav><ul className='nav__list'>
            <li className='nav__item'><Link href="/">Hjem</Link></li>
            <li className='nav__item'><Link href="/frivillig">Bliv Frivillig</Link></li>
            <li className='nav__item'><Link href="/adopter">Adopter et dyr</Link></li>
        </ul></nav>
    </header>

}
