import React from 'react'
import NewsForm from './NewsForm'
import "./style.css"
export default function NewsLetter() {
    
  return (
    <section className='lime newsletter'>
        <div className='newsletter__content'>
            <h2 className='newsletter__title'>Tilmeld dig vores nyhedsbrev</h2>
            <p className='newsletter__text'>Få inspiration og nyheder om dyrevelfærd <br/> og vores arbejde, direkte i din indbakke</p>
        </div>
        <NewsForm></NewsForm>
    </section>
  )
}
