import Image from 'next/image'
import React from 'react'
import "./style.css"
export default function InNeed() {
  return (
    <article className='in_need dark'>
        <div className='in_need__content'>
            <h2 className='in_need__title'>Står du med et dyr i nød?</h2>
            <p className='in_need__text'>Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp og håndtering af dyr</p>
        </div>
        <Image src={"/save.jpg"} width={512} height={320} alt='Sonic bliver hjælpet' className='in_need__image'/>
    </article>
  )
}
