import Image from 'next/image'
import React from 'react'
import "./style.css"
export default function Hero() {
    return (
        <section className='hero lime'>
            <div className='hero_text_wrapper'>
                <h1 className='hero_title'>Foreningen for Dyrevelfærd</h1>
                <p className='hero_text'>Vi specialiserer os i dyrevelfærd</p>
            </div>
            <Image src="/kittens.jpg" alt='kittens' height={300} width={300} className='hero_img'></Image>
        </section>
    )
}
